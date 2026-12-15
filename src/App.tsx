/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AppView, Language } from './types';
import { homeCopy } from './data/homeData';
import { lazyWithRetry } from './utils/lazyWithRetry';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackToTop } from './components/BackToTop';
import { ErrorBoundary } from './components/ErrorBoundary';

const FounderView = lazyWithRetry(() =>
  import('./components/FounderView').then((m) => ({ default: m.FounderView }))
);
const PrinciplesView = lazyWithRetry(() =>
  import('./components/PrinciplesView').then((m) => ({ default: m.PrinciplesView }))
);
const DiagnosticHubView = lazyWithRetry(() =>
  import('./components/DiagnosticHubView').then((m) => ({ default: m.DiagnosticHubView }))
);
const PrivacyView = lazyWithRetry(() =>
  import('./components/PrivacyView').then((m) => ({ default: m.PrivacyView }))
);

const LANG_STORAGE_KEY = 'opex_lean_lang_v3';
const COOKIE_STORAGE_KEY = 'opex_cookie_consent';

function getInitialLanguage(): Language {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get('lang') || '').toLowerCase();
    if (urlLang === 'fr' || urlLang === 'fr-fr') return 'fr';
    if (urlLang === 'pt' || urlLang === 'pt-pt') return 'pt';
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'fr') return 'fr';
  } catch {
    // ignore storage errors
  }
  return 'pt';
}

function getInitialView(): AppView {
  try {
    const params = new URLSearchParams(window.location.search);
    const v = (params.get('view') || '').toLowerCase();
    if (v === 'founder' || v === 'fondateur' || v === 'fundador') return 'founder';
    if (v === 'hub' || v === 'outils' || v === 'diagnosticos' || v === 'diagnostics') {
      return 'hub';
    }
    if (
      v === 'principles' ||
      v === 'autodiagnostico' ||
      v === '9-principios' ||
      v === 'diagnostic' ||
      v === 'diagnostico'
    ) {
      return 'principles';
    }
    if (v === 'privacy' || v === 'privacidade') return 'privacy';
  } catch {
    // ignore URL errors
  }
  return 'home';
}

const VALID_HUB_TOOLS = new Set([
  'maturidade-lean',
  'lideranca',
  'planeamento',
  'compras',
  'manutencao',
  'qualidade',
]);

const HUB_TOOL_SEO: Record<
  string,
  Record<Language, { title: string; desc: string }>
> = {
  'maturidade-lean': {
    pt: {
      title: 'OpEx Lean | Auditoria 01: Maturidade Lean & Operacional (30 Perguntas)',
      desc: 'Avalie os 6 Eixos do sistema Lean no terreno (5S, VSM, Fluxo Puxado, Jidoka, A3) e receba um Radar imediato face ao benchmark 3.50.',
    },
    fr: {
      title: 'OpEx Lean | Audit 01 : Maturité Lean & Opérationnelle (30 Questions)',
      desc: 'Évaluez les 6 Axes du système Lean en atelier (5S, VSM, Flux Tiré, Jidoka, A3) et obtenez votre Radar immédiat face au benchmark 3.50.',
    },
  },
  lideranca: {
    pt: {
      title: 'OpEx Lean | Auditoria 02: Liderança & Estilo de Gestão no Terreno',
      desc: 'Meça a maturidade gerencial em 5 pilares: presença Gemba, rituais diários AIC/SQCDP, autonomia das equipas e segurança psicológica.',
    },
    fr: {
      title: 'OpEx Lean | Audit 02 : Leadership & Style de Management Terrain',
      desc: 'Mesurez votre posture managériale sur 5 piliers : Gemba Walk, rituels AIC quotidiens, autonomie des équipes et culture sans blâme.',
    },
  },
  planeamento: {
    pt: {
      title: 'OpEx Lean | Auditoria 03: Planeamento Integrado, S&OP & OTIF',
      desc: 'Diagnostique o alinhamento entre procura, PIC/S&OP, MPS, programação fina de fábrica, dados mestres e taxa de serviço OTIF.',
    },
    fr: {
      title: 'OpEx Lean | Audit 03 : Planification Intégrée, PIC/S&OP & OTIF',
      desc: 'Diagnostiquez la synchronisation entre demande commerciale, PIC (S&OP), PDP/APS, ordonnancement et fiabilité des données.',
    },
  },
  compras: {
    pt: {
      title: 'OpEx Lean | Auditoria 04: Compras, TCO & Aprovisionamento',
      desc: 'Avalie a gestão de categorias, negociação TCO, desempenho de fornecedores, contratos e redução de custos de aquisição.',
    },
    fr: {
      title: 'OpEx Lean | Audit 04 : Achats, Coût Global (TCO) & Approvisionnements',
      desc: 'Évaluez la maturité de votre fonction Achats : familles d’achats, négociation TCO, panel fournisseurs, contrats et stocks.',
    },
  },
  manutencao: {
    pt: {
      title: 'OpEx Lean | Auditoria 05: Manutenção TPM, OEE/TRS & SMED',
      desc: 'Identifique perdas de disponibilidade, avarias crónicas, manutenção autónoma TPM e redução de setups (SMED) em 30 perguntas.',
    },
    fr: {
      title: 'OpEx Lean | Audit 05 : Maintenance TPM, TRS/OEE & SMED',
      desc: 'Identifiez les pertes machine, micro-arrêts, maintenance autonome TPM et chantiers SMED pour libérer de la capacité sans CAPEX.',
    },
  },
  qualidade: {
    pt: {
      title: 'OpEx Lean | Auditoria 06: Qualidade Terreno, Poka-Yoke & CNQ',
      desc: 'Meça o custo da não-qualidade (CNQ), refugos, retrabalho, prevenção Poka-Yoke na fonte e eficácia de ações 8D/A3.',
    },
    fr: {
      title: 'OpEx Lean | Audit 06 : Qualité Terrain, Poka-Yoke & Coût Non-Qualité',
      desc: 'Mesurez vos coûts de non-qualité (CNQ), rebuts, retouches, détrompeurs Poka-Yoke à la source et résolution 8D/A3.',
    },
  },
};

function getInitialHubTool(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const tool = (params.get('tool') || '').toLowerCase();
    if (VALID_HUB_TOOLS.has(tool)) return tool;
  } catch {
    // ignore URL errors
  }
  return null;
}

function buildUrl(view: AppView, lang: Language, sectionId?: string, hubToolId?: string | null): string {
  const basePath = '/';
  const query = new URLSearchParams();
  if (view !== 'home') query.set('view', view);
  if (view === 'hub' && hubToolId && VALID_HUB_TOOLS.has(hubToolId)) {
    query.set('tool', hubToolId);
  }
  if (lang === 'fr') query.set('lang', 'fr');
  const qs = query.toString();
  const hash = sectionId ? `#${sectionId}` : '';
  return `${basePath}${qs ? `?${qs}` : ''}${hash}`;
}

function setMetaContent(selector: string, content: string, attr: 'content' | 'href' = 'content') {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, content);
}

function buildStructuredData(
  lang: Language,
  activeView: AppView,
  canonicalOrigin: string,
  resolvedUrl: string,
  pageTitle: string,
  pageDesc: string,
  hubToolId: string | null
) {
  const isFr = lang === 'fr';
  const localeCode = isFr ? 'fr-FR' : 'pt-PT';
  const homeUrl = isFr ? `${canonicalOrigin}/?lang=fr` : `${canonicalOrigin}/`;
  const localeCopy = homeCopy[lang];

  const orgDesc = isFr
    ? 'Lean Management, excellence opérationnelle et management de transition en France et au Portugal. 0 slide, 100 % terrain au Gemba : diagnostic de 15 jours, supervision active et garantie de résultats.'
    : 'Lean Management, excelência operacional e gestão de transição em Portugal e França. 0 slides, 100 % terreno no Gemba: diagnóstico de 15 dias, supervisão ativa e garantia de resultados.';
  const siteDesc = isFr
    ? 'Lean Management, excellence opérationnelle et management de transition en France et au Portugal.'
    : 'Lean Management, excelência operacional e gestão de transição em Portugal e França.';

  const organizationNode = {
    '@type': ['ProfessionalService', 'ConsultingService'],
    '@id': `${canonicalOrigin}/#organization`,
    name: isFr
      ? 'OPEX Lean — Conseil en Lean Management & Excellence Opérationnelle'
      : 'OPEX Lean — Consultoria Lean Management & Excellence Opérationnelle',
    alternateName: ['OPEX Lean', 'OpEx Lean', 'Armandino Seixas'],
    url: `${canonicalOrigin}/`,
    logo: `${canonicalOrigin}/assets/aistudio/logo-opex-lean_d2b62a02.png`,
    image: `${canonicalOrigin}/src/assets/images/hero_gemba_factory_1795511926506.jpg`,
    telephone: '+351912771681',
    email: 'geral@opex-lean.eu',
    priceRange: '$$',
    description: orgDesc,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'consulting inquiries',
        email: 'geral@opex-lean.eu',
        telephone: '+351912771681',
        areaServed: ['FR', 'PT'],
        availableLanguage: ['French', 'Portuguese'],
      },
    ],
    audience: {
      '@type': 'BusinessAudience',
      audienceType:
        'Dirigeants PME, Directeurs Industriels, Responsables de Site, Diretores Industriais, Diretores de Operações',
    },
    areaServed: [
      { '@type': 'Country', name: 'France' },
      { '@type': 'Country', name: 'Portugal' },
      { '@type': 'AdministrativeArea', name: 'Europe' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rua Dr. Manuel Rodrigues, n.º 3, 2.º Dto.',
      addressLocality: 'Caxias / Oeiras / Lisboa',
      postalCode: '2760-048',
      addressCountry: 'PT',
    },
    founder: { '@id': `${canonicalOrigin}/#founder` },
    knowsAbout: [
      'Conseil en Lean Management',
      'Excellence Opérationnelle',
      'Amélioration des résultats industriels',
      'Rentabilité industrielle et EBITDA',
      "Gestion d'équipe de production et management terrain",
      'Consultoria Lean Management Portugal',
      'Melhoria de resultados e rentabilidade',
      'Gestão de equipas industriais',
      'Kaizen, Gemba, SMED, 5S, SQCDP, VSM, OEE, TRS, Kanban',
    ],
  };

  const founderNode = {
    '@type': 'Person',
    '@id': `${canonicalOrigin}/#founder`,
    name: 'Armandino Seixas',
    jobTitle: isFr
      ? 'Consultant Senior en Excellence Opérationnelle, Lean Management & Transition — Fondateur d’OPEX Lean'
      : 'Consultor Sénior em Excelência Operacional, Lean Management & Transição — Fundador da OPEX Lean',
    image: `${canonicalOrigin}/assets/aistudio/armandino_3d0f8cc6.png`,
    url: 'https://www.linkedin.com/in/armandino-seixas-lean-performance-advisor/',
    sameAs: ['https://www.linkedin.com/in/armandino-seixas-lean-performance-advisor/'],
    knowsLanguage: ['pt-PT', 'fr-FR', 'en', 'es'],
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${canonicalOrigin}/#website`,
    url: `${canonicalOrigin}/`,
    name: 'OPEX Lean',
    description: siteDesc,
    inLanguage: ['pt-PT', 'fr-FR'],
    publisher: { '@id': `${canonicalOrigin}/#organization` },
  };

  const graph: Record<string, unknown>[] = [websiteNode, organizationNode, founderNode];

  if (activeView === 'home') {
    graph.push({
      '@type': 'FAQPage',
      inLanguage: localeCode,
      mainEntity: localeCopy.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: isFr
            ? 'OpEx Lean — Conseil Lean & Excellence Opérationnelle'
            : 'OpEx Lean — Consultoria Lean & Excelência Operacional',
          item: homeUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: isFr ? 'Hub des Outils de Diagnostic' : 'Hub de Ferramentas de Diagnóstico',
          item: `${canonicalOrigin}/?view=hub${isFr ? '&lang=fr' : ''}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: isFr ? 'Direction Exécutive · Armandino Seixas' : 'Direção Executiva · Armandino Seixas',
          item: `${canonicalOrigin}/?view=founder${isFr ? '&lang=fr' : ''}`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: isFr ? 'Autodiagnostic 6 Axes & 73 Fiches' : 'Autodiagnóstico 6 Eixos & 73 Fichas',
          item: `${canonicalOrigin}/?view=principles${isFr ? '&lang=fr' : ''}`,
        },
      ],
    });
  } else {
    if (activeView === 'hub' || activeView === 'principles') {
      graph.push({
        '@type': 'WebApplication',
        '@id': `${resolvedUrl}#webapp`,
        name: pageTitle,
        url: resolvedUrl,
        inLanguage: localeCode,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        description: pageDesc,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      });
    } else if (activeView === 'founder') {
      graph.push({
        '@type': 'ProfilePage',
        url: resolvedUrl,
        inLanguage: localeCode,
        mainEntity: { '@id': `${canonicalOrigin}/#founder` },
      });
    }

    const viewLabel =
      activeView === 'founder'
        ? localeCopy.nav.founder
        : activeView === 'principles'
          ? localeCopy.nav.tools
          : activeView === 'privacy'
            ? localeCopy.footer.privacy
            : hubToolId && HUB_TOOL_SEO[hubToolId]
              ? HUB_TOOL_SEO[hubToolId][lang].title.replace(/^OpEx Lean \| /, '')
              : localeCopy.nav.hub;

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: isFr ? 'Accueil · OpEx Lean' : 'Início · OpEx Lean',
          item: homeUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: viewLabel,
          item: resolvedUrl,
        },
      ],
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function scrollToSectionStart(sectionId: string) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activeView, setActiveView] = useState<AppView>(getInitialView);
  const [hubToolId, setHubToolId] = useState<string | null>(getInitialHubTool);
  const [prefillDiagnosticNotes, setPrefillDiagnosticNotes] = useState<string | null>(null);
  const pendingSectionRef = useRef<string | null>(null);
  const [showCookieBanner, setShowCookieBanner] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(COOKIE_STORAGE_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'fr' ? 'fr-FR' : 'pt-PT';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }

    let pageTitle =
      lang === 'fr'
        ? 'Armandino Seixas | Consultant Lean Management, Excellence Opérationnelle & Transition — OPEX Lean'
        : 'Armandino Seixas | Consultor Lean Management, Excelência Operacional & Transição — OPEX Lean';
    let pageDesc =
      lang === 'fr'
        ? 'Lean Management, excellence opérationnelle et management de transition en France et au Portugal. 0 slide, 100 % terrain au Gemba : diagnostic de 15 jours, supervision active et garantie de résultats.'
        : 'Lean Management, excelência operacional e gestão de transição em Portugal e França. 0 slides, 100 % terreno no Gemba: diagnóstico de 15 dias, supervisão ativa e garantia de resultados.';

    if (activeView === 'founder') {
      pageTitle =
        lang === 'fr'
          ? 'Armandino Seixas | Consultant Lean Management, Excellence Opérationnelle & Transition — OPEX Lean'
          : 'Armandino Seixas | Consultor Lean Management, Excelência Operacional & Transição — OPEX Lean';
      pageDesc =
        lang === 'fr'
          ? 'Lean Management, excellence opérationnelle et management de transition en France et au Portugal. 0 slide, 100 % terrain au Gemba : diagnostic de 15 jours, supervision active et garantie de résultats.'
          : 'Lean Management, excelência operacional e gestão de transição em Portugal e França. 0 slides, 100 % terreno no Gemba: diagnóstico de 15 dias, supervisão ativa e garantia de resultados.';
    } else if (activeView === 'principles') {
      pageTitle =
        lang === 'fr'
          ? 'OpEx Lean | Penser Lean : 9 Principes — Diagnostic 6 Axes (30 Questions)'
          : 'OpEx Lean | Pensar Lean: 9 Princípios — Diagnóstico 6 Eixos (30 Perguntas)';
      pageDesc =
        lang === 'fr'
          ? 'Évaluez votre maturité Lean sur 6 Axes (30 Questions Gemba), comparez au Benchmark 3.50, générez un plan d’action à 90 jours et explorez les 73 fiches terrain.'
          : 'Avalie a maturidade Lean em 6 Eixos (30 Perguntas Gemba), compare com o Benchmark 3.50, gere um plano a 90 dias e explore as 73 fichas de terreno.';
    } else if (activeView === 'hub') {
      const toolMeta = hubToolId ? HUB_TOOL_SEO[hubToolId]?.[lang] : undefined;
      if (toolMeta) {
        pageTitle = toolMeta.title;
        pageDesc = toolMeta.desc;
      } else {
        pageTitle =
          lang === 'fr'
            ? 'OpEx Lean | Hub des Outils de Diagnostic'
            : 'OpEx Lean | Hub de Ferramentas de Diagnóstico';
        pageDesc =
          lang === 'fr'
            ? 'Accédez aux 6 diagnostics OpEx Lean : Maturité Lean, Leadership, Planification, Achats, Maintenance TPM & TRS, Qualité Terrain & CNQ.'
            : 'Aceda aos 6 diagnósticos OpEx Lean: Maturidade Lean, Liderança, Planeamento, Compras, Manutenção TPM & TRS, Qualidade Terreno & CNQ.';
      }
    } else if (activeView === 'privacy') {
      pageTitle =
        lang === 'fr'
          ? 'OpEx Lean | Confidentialité RGPD & Mentions Légales'
          : 'OpEx Lean | Privacidade RGPD & Menções Legais';
      pageDesc =
        lang === 'fr'
          ? 'Politique de confidentialité RGPD (UE 2016/679), gestion des cookies et mentions légales d’OpEx Lean pour ses interventions en France, au Portugal et à l’international.'
          : 'Política de privacidade RGPD (UE 2016/679), gestão de cookies e menções legais da OpEx Lean para atuações em Portugal, França e espaço internacional.';
    }

    document.title = pageTitle;
    setMetaContent('meta[name="description"]', pageDesc);
    setMetaContent('#og-title', pageTitle);
    setMetaContent('#og-description', pageDesc);
    setMetaContent('#twitter-title', pageTitle);
    setMetaContent('#twitter-description', pageDesc);
    setMetaContent('#og-locale', lang === 'fr' ? 'fr_FR' : 'pt_PT');
    setMetaContent('#og-locale-alt', lang === 'fr' ? 'pt_PT' : 'fr_FR');
    setMetaContent(
      '#og-image-alt',
      lang === 'fr'
        ? 'OPEX Lean — Conseil en Lean Management et Excellence Opérationnelle'
        : 'OPEX Lean — Consultoria em Lean Management e Excelência Operacional'
    );

    try {
      const canonicalOrigin = 'https://opex-lean.eu';
      const resolvedUrl = `${canonicalOrigin}${buildUrl(activeView, lang, undefined, hubToolId)}`;
      const ptUrl = `${canonicalOrigin}${buildUrl(activeView, 'pt', undefined, hubToolId)}`;
      const frUrl = `${canonicalOrigin}${buildUrl(activeView, 'fr', undefined, hubToolId)}`;
      setMetaContent('#canonical-link', resolvedUrl, 'href');
      setMetaContent('#hreflang-pt', ptUrl, 'href');
      setMetaContent('#hreflang-fr', frUrl, 'href');
      setMetaContent('#hreflang-default', ptUrl, 'href');
      setMetaContent('#og-url', resolvedUrl);
      const socialImg = `${canonicalOrigin}/src/assets/images/hero_gemba_factory_1795511926506.jpg`;
      setMetaContent('#og-image', socialImg);
      setMetaContent('#twitter-image', socialImg);

      const ldJsonEl = document.getElementById('structured-data');
      if (ldJsonEl) {
        ldJsonEl.textContent = buildStructuredData(
          lang,
          activeView,
          canonicalOrigin,
          resolvedUrl,
          pageTitle,
          pageDesc,
          hubToolId
        );
      }
    } catch {
      // ignore location errors
    }
  }, [lang, activeView, hubToolId]);

  // Listen for browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveView(getInitialView());
      setLang(getInitialLanguage());
      setHubToolId(getInitialHubTool());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Handle initial URL hash navigation on first load
  useEffect(() => {
    const initialHash = window.location.hash.replace(/^#/, '');
    if (initialHash) {
      pendingSectionRef.current = initialHash;
    }
  }, []);

  // Scroll to deferred anchor once target view mounts
  useEffect(() => {
    const targetId = pendingSectionRef.current;
    if (!targetId) return;

    let attempts = 0;
    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        pendingSectionRef.current = null;
        scrollToSectionStart(targetId);
      } else if (attempts < 15) {
        attempts += 1;
        window.setTimeout(tryScroll, 50);
      } else {
        pendingSectionRef.current = null;
      }
    };

    const timer = window.setTimeout(tryScroll, 30);
    return () => window.clearTimeout(timer);
  }, [activeView]);

  const handleChangeLang = useCallback(
    (nextLang: Language) => {
      setLang(nextLang);
      try {
        const currentHash = window.location.hash.replace(/^#/, '') || undefined;
        const nextUrl = buildUrl(activeView, nextLang, currentHash, hubToolId);
        window.history.pushState({ view: activeView, lang: nextLang, tool: hubToolId }, '', nextUrl);
      } catch {
        // ignore history errors
      }
    },
    [activeView, hubToolId]
  );

  const handleSelectHubTool = useCallback(
    (toolId: string | null) => {
      setHubToolId(toolId);
      try {
        const nextUrl = buildUrl('hub', lang, undefined, toolId);
        if (window.location.pathname + window.location.search !== nextUrl) {
          window.history.pushState({ view: 'hub', lang, tool: toolId }, '', nextUrl);
        }
      } catch {
        // ignore history errors
      }
    },
    [lang]
  );

  const handleNavigate = useCallback(
    (view: AppView, sectionId?: string, prefillNotes?: string, nextHubToolId?: string | null) => {
      if (prefillNotes) {
        setPrefillDiagnosticNotes(prefillNotes);
      }

      const resolvedToolId = view === 'hub' ? (nextHubToolId ?? null) : null;
      if (view === 'hub') {
        setHubToolId(resolvedToolId);
      } else {
        setHubToolId(null);
      }

      try {
        const nextUrl = buildUrl(view, lang, sectionId, resolvedToolId);
        if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
          window.history.pushState({ view, lang, tool: resolvedToolId }, '', nextUrl);
        }
      } catch {
        // ignore history errors
      }

      if (view === activeView) {
        if (sectionId) {
          scrollToSectionStart(sectionId);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      pendingSectionRef.current = sectionId ?? null;
      setActiveView(view);
      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeView, lang]
  );

  const handleCookieChoice = (choice: 'essential' | 'all') => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    setShowCookieBanner(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-opex-bg text-opex-dark overflow-x-hidden max-w-full">
      <Navbar
        lang={lang}
        activeView={activeView}
        onChangeLang={handleChangeLang}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <ErrorBoundary lang={lang} onReset={() => handleNavigate('home')}>
            <HomeView
              lang={lang}
              onChangeLang={handleChangeLang}
              onNavigate={handleNavigate}
              prefillNotes={prefillDiagnosticNotes}
              onConsumedPrefill={() => setPrefillDiagnosticNotes(null)}
            />
          </ErrorBoundary>
        )}
        {activeView !== 'home' && (
          <ErrorBoundary lang={lang} onReset={() => handleNavigate('home')}>
            <Suspense
              fallback={
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                  <p className="text-sm font-mono text-slate-500">
                    {lang === 'fr' ? 'Chargement...' : 'A carregar...'}
                  </p>
                </div>
              }
            >
              {activeView === 'founder' && (
                <FounderView lang={lang} onNavigate={handleNavigate} />
              )}
              {activeView === 'principles' && (
                <PrinciplesView lang={lang} onChangeLang={handleChangeLang} onNavigate={handleNavigate} />
              )}
              {activeView === 'hub' && (
                <DiagnosticHubView
                  lang={lang}
                  initialToolId={hubToolId}
                  onSelectTool={handleSelectHubTool}
                  onNavigate={handleNavigate}
                />
              )}
              {activeView === 'privacy' && (
                <PrivacyView lang={lang} onNavigate={(view) => handleNavigate(view)} />
              )}
            </Suspense>
          </ErrorBoundary>
        )}
      </main>

      <Footer
        lang={lang}
        onChangeLang={handleChangeLang}
        onNavigate={handleNavigate}
        onOpenCookieBanner={() => setShowCookieBanner(true)}
      />

      <CookieBanner
        visible={showCookieBanner}
        lang={lang}
        onChoice={handleCookieChoice}
        onNavigate={(view) => handleNavigate(view)}
      />

      <div
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 no-print pointer-events-none ${
          showCookieBanner ? 'pb-40 sm:pb-0' : ''
        }`}
        style={{
          right: 'max(1.25rem, env(safe-area-inset-right))',
          bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
        }}
      >
        <BackToTop lang={lang} />
        <FloatingWhatsApp lang={lang} />
      </div>
    </div>
  );
}
