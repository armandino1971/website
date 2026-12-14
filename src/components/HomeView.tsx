import { FormEvent, Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  Factory,
  Lock,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AppView, DiagnosticSubmission, Language } from '../types';
import { useModalA11y } from '../utils/useModalA11y';

const ToolsCatalogModal = lazy(() =>
  import('./ToolsCatalogModal').then((m) => ({ default: m.ToolsCatalogModal }))
);
const Fiches73Section = lazy(() =>
  import('./Fiches73Section').then((m) => ({ default: m.Fiches73Section }))
);
const CashTrsSimulator = lazy(() =>
  import('./CashTrsSimulator').then((m) => ({ default: m.CashTrsSimulator }))
);
import {
  CALENDAR_CONTACT_URL,
  CONTACT_EMAIL,
  homeCopy,
  WHATSAPP_NUMBER,
} from '../data/homeData';

const HERO_GEMBA_IMAGE = '/src/assets/images/hero_gemba_factory_1795511926506.jpg';
const APPROACH_GEMBA_IMAGE = '/src/assets/images/approach_gemba_coaching_1796113014418.jpg';
const DIAG_BRIEFING_IMAGE = '/src/assets/images/diag_gemba_briefing_1796113017013.jpg';
const GEMBA_BOARD_IMAGE = '/src/assets/images/gemba_visual_board_1795511926674.jpg';
const CASE_IMAGES = [
  '/src/assets/images/case_12_org_turnaround_1795798891261.jpg',
  '/src/assets/images/case_aerospace_ops_1795511927919.jpg',
  '/src/assets/images/case_05_retail_clean_1795798913802.jpg',
  '/src/assets/images/case_07_seveso_chemical_1795798893245.jpg',
  '/src/assets/images/case_03_aero_lab_1795798890628.jpg',
  '/src/assets/images/case_lean_office_1795728324657.jpg',
  '/src/assets/images/case_10_procurement_1795798891947.jpg',
  '/src/assets/images/case_nutra_line_1795728320764.jpg',
];

interface PainCardItem {
  id: string;
  image: string;
  title: Record<Language, string>;
  desc: Record<Language, string>;
  link: Record<Language, string>;
}

const PAIN_CARDS: PainCardItem[] = [
  {
    id: 'produtividade',
    image: '/img-produtividade.jpg',
    title: {
      pt: 'Produtividade',
      fr: 'Productivité',
    },
    desc: {
      pt: 'Elimine perdas de cadência, esperas e micro-paragens para libertar até +30% de capacidade sem novo CAPEX.',
      fr: 'Éliminez les micro-arrêts, attentes et pertes de cadence pour récupérer jusqu’à +30 % de capacité sans CAPEX.',
    },
    link: {
      pt: '/produtividade.html',
      fr: '/productivite.html',
    },
  },
  {
    id: 'gargalo',
    image: '/img-gargalo.jpg',
    title: {
      pt: 'Gargalo de produção',
      fr: 'Goulot de production',
    },
    desc: {
      pt: 'Identifique e desbloqueie o posto crítico que dita o ritmo de toda a fábrica sem recrutar nem investir.',
      fr: "Identifiez et débloquez le poste critique qui cadence toute l'usine sans embaucher ni investir.",
    },
    link: {
      pt: '/gargalo-producao.html',
      fr: '/goulot-production.html',
    },
  },
  {
    id: 'stocks',
    image: '/img-stocks.jpg',
    title: {
      pt: 'Stocks e tesouraria',
      fr: 'Stocks et trésorerie',
    },
    desc: {
      pt: 'Reduza o capital retido em stocks em até -35% protegendo integralmente a fiabilidade e o nível de serviço OTIF.',
      fr: "Réduisez jusqu'à -35 % de capital immobilisé dans les stocks tout en sécurisant le taux de service OTIF.",
    },
    link: {
      pt: '/reduzir-stocks.html',
      fr: '/reduire-stocks.html',
    },
  },
  {
    id: 'prazos',
    image: '/img-prazos.jpg',
    title: {
      pt: 'Prazos de entrega',
      fr: 'Délais de livraison',
    },
    desc: {
      pt: 'Encurte o lead time e acabe com as urgências diárias através de um fluxo puxado, nivelado e protegido.',
      fr: 'Raccourcissez le lead time global et supprimez les commandes urgentes par un flux tiré, nivelé et protégé.',
    },
    link: {
      pt: '/prazos-entrega.html',
      fr: '/delais-livraison.html',
    },
  },
  {
    id: 'paragens',
    image: '/img-paragens.jpg',
    title: {
      pt: 'Paragens não planeadas',
      fr: 'Arrêts non planifiés',
    },
    desc: {
      pt: 'Erradique as avarias repetitivas e faça a manutenção sair do modo bombeiro com padrões TPM no terreno.',
      fr: 'Éradiquez les pannes répétitives et sortez la maintenance du mode pompier grâce aux standards TPM.',
    },
    link: {
      pt: '/paragens-nao-planeadas.html',
      fr: '/arrets-non-planifies.html',
    },
  },
  {
    id: 'autonomia',
    image: '/img-autonomia.jpg',
    title: {
      pt: 'Autonomia das equipas',
      fr: 'Autonomie des équipes',
    },
    desc: {
      pt: 'Desenvolva a supervisão ativa e rituais no Gemba para reduzir a dependência direta das chefias.',
      fr: "Installez la supervision active et des rituels terrain pour limiter la dépendance permanente aux chefs d'équipe.",
    },
    link: {
      pt: '/autonomia-equipas.html',
      fr: '/autonomie-equipes.html',
    },
  },
  {
    id: 'silos',
    image: '/img-silos.jpg',
    title: {
      pt: 'Trabalho em silos',
      fr: 'Travail en silo',
    },
    desc: {
      pt: 'Alinhe produção, manutenção, qualidade e supply chain em torno dos mesmos 3 KPIs de terreno.',
      fr: 'Alignez la production, la maintenance, la qualité et la supply chain autour des 3 mêmes KPI de performance.',
    },
    link: {
      pt: '/trabalho-silos.html',
      fr: '/travail-silo.html',
    },
  },
  {
    id: 'equipa-desmotivada',
    image: '/img-equipa-desmotivada.jpg',
    title: {
      pt: 'Equipa desmotivada',
      fr: 'Équipe démotivée',
    },
    desc: {
      pt: 'Volte a envolver operadores e chefias com escuta no Gemba, resolução rápida e sem cultura de culpa.',
      fr: "Remobilisez les opérateurs et chefs d'équipe grâce à l'écoute au Gemba, à l'action rapide et sans blâme.",
    },
    link: {
      pt: '/equipa-desmotivada.html',
      fr: '/equipe-demotivee.html',
    },
  },
];

function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority,
  width = 1280,
  height = 720,
  useWebp = true,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
  useWebp?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-slate-900 via-slate-800 to-opex-dark flex flex-col items-center justify-center gap-2 p-6 text-slate-300 ${className}`}
      >
        <Factory className="w-8 h-8 text-opex-orange-bright" />
        <span className="text-xs font-mono tracking-wide text-slate-400 text-center">{fallbackLabel}</span>
      </div>
    );
  }

  const webpSrc =
    useWebp && /\.(jpg|jpeg|png)$/i.test(src)
      ? src.replace(/\.(jpg|jpeg|png)$/i, '.webp')
      : null;

  return (
    <picture className="block w-full h-full">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
}

interface HomeViewProps {
  lang: Language;
  onChangeLang?: (lang: Language) => void;
  onNavigate: (
    view: AppView,
    sectionId?: string,
    prefillNotes?: string,
    hubToolId?: string | null
  ) => void;
  prefillNotes?: string | null;
  onConsumedPrefill?: () => void;
}

export function HomeView({
  lang,
  onChangeLang,
  onNavigate,
  prefillNotes = null,
  onConsumedPrefill,
}: HomeViewProps) {
  const t = homeCopy[lang];

  // 73 Fiches Terrain Catalog Modal state
  const [catalogOpen, setCatalogOpen] = useState(false);

  // Lean Success Stories Modal state
  const [selectedCaseIdx, setSelectedCaseIdx] = useState<number | null>(null);

  // FAQ accordion & filter state
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [activeFaqCategory, setActiveFaqCategory] = useState<string>('all');

  // Anonymized Client Testimonials Carousel state
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState<number>(0);
  const [carouselPaused, setCarouselPaused] = useState<boolean>(false);
  const [carouselHovered, setCarouselHovered] = useState<boolean>(false);

  // Founder portrait fallback state
  const [portraitError, setPortraitError] = useState(false);

  // Diagnostic Form state
  const [formState, setFormState] = useState<DiagnosticSubmission>({
    name: '',
    company: '',
    email: '',
    phone: '',
    region: t.form.regions[0],
    size: t.form.sizes[1],
    priority: t.form.priorities[0],
    notes: '',
  });
  const [formError, setFormError] = useState<string>('');
  const [invalidFields, setInvalidFields] = useState<{
    name?: boolean;
    company?: boolean;
    email?: boolean;
    phone?: boolean;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<DiagnosticSubmission | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [transferNotice, setTransferNotice] = useState<string | null>(null);

  const caseModalRef = useRef<HTMLDivElement>(null);

  // Accessible modals: Escape, scroll-lock, focus trap & focus restoration
  useModalA11y(selectedCaseIdx !== null, caseModalRef, () => setSelectedCaseIdx(null));

  // Sync select defaults when language changes if untouched
  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      region: homeCopy[lang].form.regions[0],
      size: homeCopy[lang].form.sizes[1],
      priority: homeCopy[lang].form.priorities[0],
    }));
  }, [lang]);

  // Apply prefilled context handed off from PrinciplesView Radar
  useEffect(() => {
    if (!prefillNotes) return;
    setFormState((prev) => ({
      ...prev,
      notes: prev.notes.includes(prefillNotes)
        ? prev.notes
        : prev.notes
        ? `${prefillNotes}\n${prev.notes}`
        : prefillNotes,
    }));
    setTransferNotice(
      lang === 'fr'
        ? 'Synthèse du Diagnostic Maturité (6 Axes / 30 Questions) préremplie ci-dessous.'
        : 'Síntese do Diagnóstico Maturidade (6 Eixos / 30 Perguntas) pré-preenchida abaixo.'
    );
    onConsumedPrefill?.();
  }, [prefillNotes, onConsumedPrefill, lang]);

  // Auto-advance testimonials carousel (respects pause, hover & reduced motion)
  useEffect(() => {
    if (carouselPaused || carouselHovered) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const count = t.testimonials.items.length;
    const timer = window.setInterval(() => {
      setActiveTestimonialIdx((prev) => (prev + 1) % count);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [carouselPaused, carouselHovered, t.testimonials.items.length]);

  const handleTransferRoiToForm = (summaryLine: string) => {
    setFormState((prev) => ({
      ...prev,
      notes: prev.notes.includes('[Simulation Cash') || prev.notes.includes('[Simulação Cash')
        ? `${summaryLine}\n${prev.notes.replace(/^\[Simula[^\n]*\n?/, '')}`
        : prev.notes
          ? `${summaryLine}\n${prev.notes}`
          : summaryLine,
    }));
    setTransferNotice(
      lang === 'fr'
        ? 'Simulation financière Cash & TRS (OEE) jointe aux notes de votre demande.'
        : 'Simulação financeira Cash & TRS (OEE) anexada às notas do seu pedido.'
    );
    onNavigate('home', 'diagnostico');
  };

  const handleTransferCaseToForm = (sector: string, title: string) => {
    const prefix =
      lang === 'fr'
        ? `[Étude de cas : ${sector} — ${title}] `
        : `[Estudo de caso: ${sector} — ${title}] `;
    setSelectedCaseIdx(null);
    setFormState((prev) => ({
      ...prev,
      notes: prev.notes.startsWith('[Étude') || prev.notes.startsWith('[Estudo') ? prev.notes : `${prefix}${prev.notes}`,
    }));
    setTransferNotice(
      lang === 'fr'
        ? `Référence « ${sector} — ${title} » ajoutée à votre demande.`
        : `Referência "${sector} — ${title}" adicionada ao seu pedido.`
    );
    onNavigate('home', 'diagnostico');
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFormError('');
    setInvalidFields({});

    const name = formState.name.trim();
    const company = formState.company.trim();
    const email = formState.email.trim();
    const phone = formState.phone.trim();
    const notes = formState.notes.trim();

    if (!name || !company || !email || !phone) {
      setInvalidFields({
        name: !name,
        company: !company,
        email: !email,
        phone: !phone,
      });
      setFormError(t.form.errRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setInvalidFields({ email: true });
      setFormError(t.form.errEmail);
      return;
    }

    const payload: DiagnosticSubmission = {
      ...formState,
      name,
      company,
      email,
      phone,
      notes,
    };

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/diagnostic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, lang }),
      });

      if (response.ok) {
        const result = (await response.json()) as { referenceId?: string };
        setSubmittedRefId(result.referenceId ?? null);
        setSubmittedData(payload);
        setCopiedSummary(false);
        return;
      }

      if (response.status === 400) {
        const errBody = (await response.json().catch(() => ({}))) as { error?: string };
        setFormError(errBody.error === 'INVALID_EMAIL' ? t.form.errEmail : t.form.errRequired);
        return;
      }

      // Server unreachable / unexpected 5xx: fall back cleanly to instant WhatsApp/Mail summary
      setSubmittedRefId(null);
      setSubmittedData(payload);
      setCopiedSummary(false);
    } catch {
      setSubmittedRefId(null);
      setSubmittedData(payload);
      setCopiedSummary(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildSummaryText = (data: DiagnosticSubmission) => {
    return lang === 'fr'
      ? `Bonjour Armandino, demande de Diagnostic Flash OpEx Lean :\n- Contact : ${data.name}\n- Entreprise : ${data.company}\n- Zone : ${data.region} (${data.size})\n- Défi : ${data.priority}\n- Email : ${data.email}\n- Tél : ${data.phone}${data.notes ? `\n- Notes : ${data.notes}` : ''}`
      : `Olá Armandino, pedido de Diagnóstico Flash OpEx Lean:\n- Contacto: ${data.name}\n- Empresa: ${data.company}\n- Zona: ${data.region} (${data.size})\n- Desafio: ${data.priority}\n- Email: ${data.email}\n- Tel: ${data.phone}${data.notes ? `\n- Notas: ${data.notes}` : ''}`;
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const text = buildSummaryText(submittedData);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedSummary(true);
    }
  };

  return (
    <div id="top">
      {/* 1. HERO SECTION */}
      <section className="bg-opex-bg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-16 lg:pb-24">

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs sm:text-sm font-semibold text-opex-orange tracking-wide uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{t.hero.guarantee}</span>
                </p>

                <h1 className="font-display font-extrabold text-opex-dark tracking-tight leading-[1.12] text-balance text-[clamp(1.85rem,3.1vw,2.85rem)]">
                  {t.hero.title1}{' '}
                  <span className="text-opex-orange">{t.hero.title2}</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {t.hero.subtitle}
                </p>

                <ul className="pt-2 space-y-2.5 border-t border-slate-200/80 max-w-2xl">
                  {t.hero.anchors.map((anchor) => (
                    <li key={anchor.lead} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-opex-orange shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-semibold text-opex-dark">{anchor.lead}</strong>
                        <span className="text-slate-400 mx-1.5" aria-hidden="true">:</span>
                        <span>{anchor.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#diagnostico"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'diagnostico');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-semibold text-sm sm:text-base transition-colors sm:whitespace-nowrap text-center"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href="#casos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'casos');
                  }}
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-semibold text-sm sm:text-base transition-colors sm:whitespace-nowrap text-center"
                >
                  {t.hero.ctaSecondary}
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('hub')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-opex-dark hover:bg-slate-800 text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer sm:whitespace-nowrap text-center"
                >
                  <span>{t.hero.ctaPrinciples}</span>
                  <ArrowRight className="w-4 h-4 text-opex-orange-bright shrink-0" />
                </button>
              </div>
            </div>

            {/* Right Commitment Surface with Editorial Factory Visual */}
            <div className="lg:col-span-5 bg-opex-dark text-white rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <ResilientImage
                  src={HERO_GEMBA_IMAGE}
                  alt={
                    lang === 'fr'
                      ? 'Accompagnement Gemba sur site industriel moderne'
                      : 'Acompanhamento Gemba em unidade industrial moderna'
                  }
                  fallbackLabel="OpEx Lean · Gemba"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-opex-dark via-opex-dark/45 to-transparent" />
                <div className="absolute bottom-3 left-6 right-6 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-mono font-semibold text-opex-orange-bright uppercase tracking-wider">
                      {t.hero.panelTitle}
                    </p>
                    <p className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                      {t.hero.panelSubtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-opex-orange-glow tabular-nums whitespace-nowrap shrink-0">
                    {t.hero.panelTag}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:px-8 sm:pb-7 sm:pt-3 divide-y divide-slate-800">
                {t.hero.metrics.map((m) => (
                  <div key={m.label} className="py-3.5 first:pt-2 last:pb-0 flex items-start gap-4">
                    <span className="font-mono font-bold text-xl text-opex-orange-bright tabular-nums w-14 shrink-0">
                      {m.value}
                    </span>
                    <div>
                      <p className="font-semibold text-sm text-white">{m.label}</p>
                      <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAIN POINTS SECTION - Os vossos problemas no terreno / Vos problèmes terrain */}
      <section id="problemas-terreno" className="py-20 lg:py-24 bg-opex-bg border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-opex-orange">
              {lang === 'fr' ? 'DÉFIS OPÉRATIONNELS EN ATELIER' : 'DESAFIOS OPERACIONAIS NO TERRENO'}
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-opex-dark mt-2 text-balance">
              {lang === 'fr' ? 'Vos problèmes terrain' : 'Os vossos problemas no terreno'}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mt-3 leading-relaxed">
              {lang === 'fr'
                ? '0 slide, 100 % concret : découvrez nos démarches chirurgicales pour débloquer la performance sur vos postes critiques.'
                : '0 slides, 100 % prático: conheça a nossa abordagem cirúrgica para desbloquear a performance nos seus postos críticos.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PAIN_CARDS.map((card) => (
              <a
                key={card.id}
                href={card.link[lang]}
                className="bg-white rounded-xl border border-slate-200 hover:border-opex-orange hover:shadow-lg transition-all overflow-hidden flex flex-col group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-opex-orange"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200 relative">
                  <img
                    src={card.image}
                    alt={card.title[lang]}
                    width={600}
                    height={375}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-opex-dark group-hover:text-opex-orange transition-colors mb-2 leading-snug">
                      {card.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed mb-4">
                      {card.desc[lang]}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-opex-orange group-hover:text-opex-orange-hover transition-colors pt-1">
                    <span>{lang === 'fr' ? 'Découvrir la démarche' : 'Ver abordagem no terreno'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. APPROACH COMPARISON */}
      <section id="abordagem" className="py-20 lg:py-24 bg-white border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-opex-orange">{t.comparison.kicker}</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-opex-dark mt-2 text-balance">
              {t.comparison.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mt-3 leading-relaxed">{t.comparison.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <div className="rounded-2xl bg-opex-bg border border-slate-200 p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider">
                  {t.comparison.tradTag}
                </p>
                <h3 className="font-display font-bold text-2xl text-slate-900 mt-2 mb-6">
                  {t.comparison.tradTitle}
                </h3>
                <ul className="divide-y divide-slate-200">
                  {t.comparison.tradItems.map((item) => (
                    <li key={item} className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-slate-600">
                      <X className="w-4 h-4 text-opex-slate shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-opex-dark text-white border border-slate-800 p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono font-semibold text-opex-orange-bright uppercase tracking-wider">
                  {t.comparison.opexTag}
                </p>
                <h3 className="font-display font-bold text-2xl text-white mt-2 mb-6">
                  {t.comparison.opexTitle}
                </h3>
                <ul className="divide-y divide-slate-800">
                  {t.comparison.opexItems.map((item) => (
                    <li key={item.lead} className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-slate-200">
                      <Check className="w-4 h-4 text-opex-orange-bright shrink-0 mt-1" />
                      <span>
                        <strong className="text-white">{item.lead}</strong> {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Field Gemba Coaching Spotlight */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-opex-bg overflow-hidden grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-opex-orange">
                  {lang === 'fr' ? '90 % Temps Terrain · Coaching Actif' : '90% Tempo no Terreno · Coaching Ativo'}
                </p>
                <h3 className="font-display font-extrabold text-2xl text-opex-dark text-balance">
                  {lang === 'fr'
                    ? 'À côté de vos superviseurs, au pied des lignes dès le Jour 1'
                    : 'Ao lado das suas chefias, junto às linhas desde o Dia 1'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'fr'
                    ? 'Les transformations échouent dans les salles de réunion. Nous formons vos chefs d’équipe en situation réelle sur le poste : résolution A3 immédiate, arbitrage cadence/qualité et ancrage des standards.'
                    : 'As transformações falham em salas de reunião. Formamos os seus chefes de equipa no posto real: resolução A3 imediata, equilíbrio ritmo/qualidade e consolidação dos padrões.'}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-slate-600">
                  {lang === 'fr' ? 'Garantie contrat 3 KPI · J90' : 'Contrato 3 KPI · Garantia D90'}
                </span>
                <a
                  href="#metodologia"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'metodologia');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-opex-orange hover:text-opex-orange-hover transition-colors sm:whitespace-nowrap"
                >
                  <span>{lang === 'fr' ? 'Voir la cadence 90 jours' : 'Ver cadência 90 dias'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 aspect-video lg:aspect-auto lg:min-h-[280px] bg-slate-900 overflow-hidden">
              <ResilientImage
                src={APPROACH_GEMBA_IMAGE}
                alt={
                  lang === 'fr'
                    ? 'Conseiller Lean et chef d’équipe accompagnant les opérateurs devant un tableau visuel en usine'
                    : 'Consultor Lean e chefe de equipa a acompanhar operadores junto ao quadro visual fabril'
                }
                fallbackLabel="OpEx Lean · Gemba Coaching"
                useWebp={false}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. METHODOLOGY */}
      <section id="metodologia" className="py-20 lg:py-24 bg-opex-bg border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-opex-orange">{t.methodology.kicker}</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-opex-dark mt-2 text-balance">
              {t.methodology.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mt-3 leading-relaxed">{t.methodology.subtitle}</p>
          </div>

          {/* 4 Sequential Transformation Steps */}
          <div className="grid md:grid-cols-2 gap-6">
            {t.methodology.steps.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
                    <span className="font-mono font-bold text-2xl text-opex-orange tabular-nums">{step.num}</span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {step.phase}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-opex-dark mb-3 text-balance">{step.title}</h3>
                  <div className="rounded-xl bg-opex-bg border border-slate-200/80 px-4 py-3 mb-5">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      <strong className="text-opex-dark">
                        {lang === 'fr' ? `${t.methodology.objectiveLabel} : ` : `${t.methodology.objectiveLabel}: `}
                      </strong>
                      {step.objective}
                    </p>
                  </div>
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 mb-3">
                    {t.methodology.actionsLabel}
                  </p>
                  <ul className="space-y-3">
                    {step.actions.map((action, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <Check className="w-4 h-4 text-opex-orange shrink-0 mt-0.5" />
                        <span>
                          {action.lead && <strong className="text-opex-dark">{action.lead} </strong>}
                          {action.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* 3-Commitment Summary Banner + CTA */}
          <div className="bg-opex-dark text-white rounded-2xl border border-slate-800 p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="grid md:grid-cols-3 gap-6 pb-6 border-b border-slate-800">
              {t.methodology.summaryItems.map((item) => (
                <div key={item.lead} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-opex-orange-bright shrink-0 mt-1" />
                  <p className="text-sm text-slate-300 leading-relaxed">
                    <strong className="text-white block mb-1">{item.lead}</strong>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {lang === 'fr'
                  ? '0 Théorie · Cadence 90 jours sans CAPEX lourd'
                  : '0 Teoria · Cadência de 90 dias sem CAPEX pesado'}
              </p>
              <a
                href="#diagnostico"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home', 'diagnostico');
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-semibold text-sm transition-colors sm:whitespace-nowrap sm:shrink-0 text-center"
              >
                <span>{t.methodology.cta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Field Visual Management Spotlight */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 aspect-video lg:aspect-auto lg:min-h-[300px] bg-slate-900 overflow-hidden">
              <ResilientImage
                src={GEMBA_BOARD_IMAGE}
                alt={
                  lang === 'fr'
                    ? 'Tableau de management visuel SQCDP au cœur de l’atelier'
                    : 'Quadro de gestão visual SQCDP no chão de fábrica'
                }
                fallbackLabel="SQCDP · Gemba Management"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-opex-orange">
                  {lang === 'fr' ? 'Pilotage Visuel · Gemba' : 'Gestão Visual · Terreno'}
                </p>
                <h3 className="font-display font-extrabold text-2xl text-opex-dark text-balance">
                  {lang === 'fr'
                    ? 'Rituels SQCDP quotidiens et autonomie des équipes'
                    : 'Rituais SQCDP diários e autonomia das equipas'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'fr'
                    ? 'Chaque poste dispose d’indicateurs visuels clairs (Sécurité, Qualité, Coût, Délai, Personnel) pour détecter les écarts en moins de 15 minutes et agir à la source.'
                    : 'Cada célula opera com indicadores visuais claros (Segurança, Qualidade, Custo, Prazo, Pessoas) para detetar desvios em minutos e eliminar causas raiz no terreno.'}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-500">
                  {lang === 'fr' ? 'Audit 01 · 6 Axes (30 Questions)' : 'Auditoria 01 · 6 Eixos (30 Perguntas)'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('hub', undefined, undefined, 'maturidade-lean')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-opex-orange hover:text-opex-orange-hover transition-colors cursor-pointer sm:whitespace-nowrap"
                >
                  <span>{lang === 'fr' ? 'Lancer l’autodiagnostic' : 'Iniciar autodiagnóstico'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FOUNDER SPOTLIGHT, REAL CASE STUDIES & RECOMMENDATIONS */}
      <section id="fundador" className="py-20 lg:py-24 bg-white border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Founder Spotlight Card linking to dedicated Founder page */}
          <div className="rounded-2xl bg-opex-dark text-white border border-slate-800 p-6 sm:p-8 lg:p-10 space-y-8">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
              <div className="flex flex-col sm:flex-row items-start gap-6 flex-1 min-w-0">
                <div className="w-24 h-32 sm:w-28 sm:h-36 rounded-xl overflow-hidden bg-slate-800 border border-slate-700 shrink-0 flex items-center justify-center">
                  {!portraitError ? (
                    <picture className="block w-full h-full">
                      <source srcSet="/assets/aistudio/armandino_3d0f8cc6.webp" type="image/webp" />
                      <img
                        src="/assets/aistudio/armandino_3d0f8cc6.png"
                        alt={
                          lang === 'fr'
                            ? 'Armandino Seixas, fondateur d’OpEx Lean'
                            : 'Armandino Seixas, fundador da OpEx Lean'
                        }
                        width={112}
                        height={144}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    </picture>
                  ) : (
                    <span className="font-display font-bold text-2xl text-slate-300">AS</span>
                  )}
                </div>

                <div className="space-y-3 max-w-3xl min-w-0 flex-1">
                  <p className="text-xs font-mono font-semibold text-opex-orange-bright uppercase tracking-wider">
                    {t.founder.kicker}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-tight text-balance">
                    {t.founder.headline}
                  </h2>
                  <p className="text-sm font-medium text-opex-orange-glow">
                    {t.founder.role}
                  </p>
                  <p className="text-xs font-mono text-slate-400">
                    {t.founder.location}
                  </p>
                  <div className="space-y-2.5 text-sm text-slate-300 leading-relaxed pt-1">
                    {t.founder.bioParagraphs.map((para, i) => (
                      <p key={i} className={i === 2 ? 'text-white font-bold' : ''}>
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-800 lg:pl-8 shrink-0">
                <div className="grid grid-cols-3 gap-4 sm:gap-5">
                  {t.founder.stats.map((st) => (
                    <div key={st.label}>
                      <p className="font-mono font-bold text-lg text-opex-orange-bright tabular-nums">{st.value}</p>
                      <p className="text-[11px] text-slate-400 leading-snug max-w-[110px]">{st.label}</p>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('founder')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-sm font-semibold transition-colors cursor-pointer sm:whitespace-nowrap text-center"
                >
                  <span>{t.founder.pageCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* 4 Key Benchmarks */}
            <div className="pt-6 border-t border-slate-800">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 mb-4">
                {t.founder.credentialsTitle}
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {t.founder.credentials.map((cred) => (
                  <div
                    key={cred.code}
                    className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-1.5"
                  >
                    <p className="font-mono text-[11px] font-bold text-opex-orange-bright uppercase tracking-wider">
                      {cred.code}
                    </p>
                    <h3 className="font-display font-bold text-sm text-white leading-snug">{cred.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{cred.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lean Success Stories / Real Case Studies (Adjacent Proof) */}
          <div id="casos" className="scroll-mt-20">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-opex-orange">{t.cases.kicker}</p>
              <h2 className="font-display font-extrabold text-3xl text-opex-dark mt-2">{t.cases.title}</h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">{t.cases.subtitle}</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.cases.items.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCaseIdx(idx)}
                  className="text-left bg-opex-bg rounded-2xl border border-slate-200 hover:border-opex-orange overflow-hidden flex flex-col justify-between group cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-opex-orange"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                      <ResilientImage
                        src={c.image || CASE_IMAGES[idx % CASE_IMAGES.length]}
                        alt={`${c.sector} — ${c.title}`}
                        fallbackLabel={c.sector}
                        width={800}
                        height={600}
                        useWebp={false}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-7 pb-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-slate-500 mb-3">
                        <span className="font-semibold text-opex-orange">{c.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span>{c.meta}</span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-opex-dark group-hover:text-opex-orange transition-colors mb-2">
                        {c.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                  <div className="p-7 pt-5 w-full">
                    <div className="pt-4 border-t border-slate-200 flex items-baseline justify-between gap-2">
                      <div>
                        <span className="font-mono font-bold text-2xl text-opex-dark tabular-nums">{c.metric}</span>
                        <span className="block text-xs text-slate-500 mt-0.5">{c.metricLabel}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-600 text-right shrink-0">{c.method}</span>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-slate-900 group-hover:text-opex-orange transition-colors">
                      <span>{t.cases.cardAction}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
            {t.cases.disclaimer && (
              <p className="text-xs text-slate-500 mt-5">{t.cases.disclaimer}</p>
            )}
          </div>

          {/* Anonymized Client Testimonials Carousel (Role & Sector Only) */}
          <div
            id="depoimentos"
            className="scroll-mt-20 space-y-8"
            role="region"
            aria-roledescription="carousel"
            aria-label={t.testimonials.title}
            onMouseEnter={() => setCarouselHovered(true)}
            onMouseLeave={() => setCarouselHovered(false)}
            onKeyDown={(e) => {
              const count = t.testimonials.items.length;
              if (e.key === 'ArrowLeft') {
                setActiveTestimonialIdx((prev) => (prev - 1 + count) % count);
              } else if (e.key === 'ArrowRight') {
                setActiveTestimonialIdx((prev) => (prev + 1) % count);
              }
            }}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-opex-orange">
                  {t.testimonials.kicker}
                </p>
                <h2 className="font-display font-extrabold text-3xl text-opex-dark mt-2">
                  {t.testimonials.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                  {t.testimonials.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums mr-1">
                  0{activeTestimonialIdx + 1} / 0{t.testimonials.items.length}
                </span>
                <button
                  type="button"
                  onClick={() => setCarouselPaused((prev) => !prev)}
                  aria-label={carouselPaused ? t.testimonials.playLabel : t.testimonials.pauseLabel}
                  title={carouselPaused ? t.testimonials.playLabel : t.testimonials.pauseLabel}
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:border-slate-300 text-slate-700 hover:text-opex-dark flex items-center justify-center transition-colors cursor-pointer"
                >
                  {carouselPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveTestimonialIdx(
                      (prev) => (prev - 1 + t.testimonials.items.length) % t.testimonials.items.length
                    )
                  }
                  aria-label={t.testimonials.prevLabel}
                  title={t.testimonials.prevLabel}
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:border-opex-orange text-slate-800 hover:text-opex-orange flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveTestimonialIdx((prev) => (prev + 1) % t.testimonials.items.length)
                  }
                  aria-label={t.testimonials.nextLabel}
                  title={t.testimonials.nextLabel}
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-opex-dark hover:bg-opex-orange text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {(() => {
              const activeRec =
                t.testimonials.items[activeTestimonialIdx] || t.testimonials.items[0];
              return (
                <div className="space-y-4">
                  {/* Main Spotlight Slide */}
                  <div
                    id="testimonial-panel"
                    role="tabpanel"
                    aria-live="polite"
                    className="bg-opex-dark text-white rounded-2xl border border-slate-800 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-mono font-semibold text-opex-orange-bright uppercase tracking-wider">
                        {activeRec.sector}
                      </span>
                      <span className="text-xs font-mono text-opex-orange-glow">
                        {t.testimonials.verifiedLabel}
                      </span>
                    </div>

                    <div className="flex items-start gap-4 sm:gap-6">
                      <Quote
                        aria-hidden="true"
                        className="w-8 h-8 sm:w-10 sm:h-10 text-opex-orange-bright shrink-0 mt-1"
                      />
                      <blockquote className="font-display font-semibold text-lg sm:text-xl lg:text-2xl text-white leading-relaxed text-balance">
                        {activeRec.quote}
                      </blockquote>
                    </div>

                    <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-opex-orange text-white flex items-center justify-center shrink-0 shadow-sm">
                          <Building2 className="w-6 h-6 text-white" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-display font-bold text-base sm:text-lg text-white">
                            {activeRec.role}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-300 font-medium">
                            {activeRec.sector}
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-2"
                        role="tablist"
                        aria-label={t.testimonials.title}
                        onKeyDown={(e) => {
                          const count = t.testimonials.items.length;
                          if (e.key === 'ArrowRight') {
                            e.stopPropagation();
                            setActiveTestimonialIdx((prev) => (prev + 1) % count);
                          } else if (e.key === 'ArrowLeft') {
                            e.stopPropagation();
                            setActiveTestimonialIdx((prev) => (prev - 1 + count) % count);
                          }
                        }}
                      >
                        {t.testimonials.items.map((item, idx) => (
                          <button
                            key={`${item.role}-${idx}`}
                            type="button"
                            role="tab"
                            aria-selected={activeTestimonialIdx === idx}
                            aria-controls="testimonial-panel"
                            aria-label={`${item.role} — ${item.sector}`}
                            onClick={() => setActiveTestimonialIdx(idx)}
                            className="py-2 px-0.5 flex items-center cursor-pointer"
                          >
                            <span
                              className={`block h-2 rounded-full transition-all ${
                                activeTestimonialIdx === idx
                                  ? 'w-8 bg-opex-orange-bright'
                                  : 'w-2.5 bg-slate-600 hover:bg-slate-400'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Quick Executive Selector Strip (5 Anonymized Items) */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                    {t.testimonials.items.map((rec, idx) => {
                      const isActive = activeTestimonialIdx === idx;
                      return (
                        <button
                          key={`${rec.role}-${idx}`}
                          type="button"
                          aria-current={isActive ? 'true' : undefined}
                          onClick={() => setActiveTestimonialIdx(idx)}
                          className={`text-left rounded-xl p-4 border transition-colors flex items-center gap-3 cursor-pointer ${
                            isActive
                              ? 'bg-white border-opex-orange'
                              : 'bg-opex-bg border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? 'bg-opex-orange text-white'
                                : 'bg-opex-dark text-white'
                            }`}
                          >
                            <Building2 className="w-4 h-4 text-white" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-xs sm:text-sm text-opex-dark truncate">{rec.role}</p>
                            <p className="text-[11px] sm:text-xs text-slate-500 truncate">
                              {rec.sector}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE CASH & TRS (OEE) FINANCIAL SIMULATOR */}
      <Suspense
        fallback={
          <section
            id="roi"
            className="py-16 lg:py-20 bg-opex-bg border-b border-slate-200 scroll-mt-20"
            aria-busy="true"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="h-72 rounded-2xl bg-white border border-slate-200 animate-pulse" />
            </div>
          </section>
        }
      >
        <CashTrsSimulator
          lang={lang}
          onTransferToDiagnostic={handleTransferRoiToForm}
        />
      </Suspense>

      {/* 6. DIAGNOSTIC TOOLS HUB INVITATION (AUTO-ÉVALUATION BEFORE 73 FICHES) */}
      <section
        id="hub-diagnosticos"
        className="py-16 lg:py-20 bg-white border-b border-slate-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-opex-dark text-white border border-slate-800 p-7 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-opex-orange-bright">
                {lang === 'fr'
                  ? 'AUTO-ÉVALUATION GRATUITE · HUB DES OUTILS'
                  : 'AUTOAVALIAÇÃO GRATUITA · HUB DE FERRAMENTAS'}
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-tight text-balance">
                {lang === 'fr'
                  ? 'Évaluez votre situation gratuitement avec nos outils de diagnostic'
                  : 'Avalie a sua situação gratuitamente com as nossas ferramentas de diagnóstico'}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {lang === 'fr'
                  ? 'En 5 à 10 minutes, mesurez le niveau de maturité réel de votre opération en Lean, Leadership, Planification, Achats, Maintenance TPM et Qualité. Obtenez immédiatement votre graphique Radar face au benchmark industriel et identifiez vos priorités d’action.'
                  : 'Em 5 a 10 minutos, avalie o nível real de maturidade da sua operação em Lean, Liderança, Planeamento, Compras, Manutenção TPM e Qualidade. Obtenha de imediato o seu gráfico Radar face ao benchmark industrial e identifique as prioridades de ação.'}
              </p>
              <div className="pt-2">
                <a
                  href={`/${lang === 'fr' ? '?view=hub&lang=fr' : '?view=hub'}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('hub');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-semibold text-sm sm:text-base transition-colors shadow-xs sm:whitespace-nowrap"
                >
                  <span>
                    {lang === 'fr'
                      ? 'Accéder au Hub des Outils de Diagnostic'
                      : 'Aceder ao Hub de Ferramentas de Diagnóstico'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {[
                {
                  id: 'maturidade-lean',
                  num: '01',
                  label: lang === 'fr' ? 'Maturité Lean' : 'Maturidade Lean',
                  meta: lang === 'fr' ? '6 axes · 30 q.' : '6 eixos · 30 p.',
                },
                {
                  id: 'lideranca',
                  num: '02',
                  label: lang === 'fr' ? 'Leadership & Culture' : 'Liderança & Cultura',
                  meta: lang === 'fr' ? '5 piliers · 25 q.' : '5 pilares · 25 p.',
                },
                {
                  id: 'planeamento',
                  num: '03',
                  label: lang === 'fr' ? 'Planification' : 'Planeamento',
                  meta: lang === 'fr' ? '5 piliers · 25 q.' : '5 pilares · 25 p.',
                },
                {
                  id: 'compras',
                  num: '04',
                  label: lang === 'fr' ? 'Achats & TCO' : 'Compras & TCO',
                  meta: lang === 'fr' ? '5 piliers · 25 q.' : '5 pilares · 25 p.',
                },
                {
                  id: 'manutencao',
                  num: '05',
                  label: lang === 'fr' ? 'Maintenance TPM' : 'Manutenção TPM',
                  meta: lang === 'fr' ? '6 axes · 30 q.' : '6 eixos · 30 p.',
                },
                {
                  id: 'qualidade',
                  num: '06',
                  label: lang === 'fr' ? 'Qualité & CNQ' : 'Qualidade & CNQ',
                  meta: lang === 'fr' ? '5 piliers · 25 q.' : '5 pilares · 25 p.',
                },
              ].map((item) => (
                <a
                  key={item.num}
                  href={`/${lang === 'fr' ? `?view=hub&tool=${item.id}&lang=fr` : `?view=hub&tool=${item.id}`}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('hub', undefined, undefined, item.id);
                  }}
                  className="rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-opex-orange p-3.5 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-opex-orange-bright">{item.num}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-opex-orange-bright group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="font-display font-bold text-xs sm:text-sm text-white leading-snug">
                    {item.label}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400 mt-0.5">{item.meta}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. 73 ILLUSTRATED FIELD SHEETS (FICHES TERRAIN) */}
      <Suspense
        fallback={
          <section
            id="ferramentas"
            className="py-16 lg:py-20 bg-white border-b border-slate-200 scroll-mt-20"
            aria-busy="true"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="h-72 rounded-2xl bg-opex-bg border border-slate-200 animate-pulse" />
            </div>
          </section>
        }
      >
        <Fiches73Section
          lang={lang}
          onChangeLang={onChangeLang}
          kicker={t.toolsSection.kicker}
          title={t.toolsSection.title}
          subtitle={t.toolsSection.subtitle}
          openCatalogBtn={t.toolsSection.openCatalogBtn}
          openDiagnosticBtn={t.toolsSection.openDiagnosticBtn}
          onOpenFullCatalog={() => setCatalogOpen(true)}
          onOpenPrinciples={() => onNavigate('hub')}
          onDeployFiche={(ficheTitle) => {
            const prefix =
              lang === 'fr'
                ? `[Fiche terrain ciblée : ${ficheTitle}] `
                : `[Ficha de terreno selecionada: ${ficheTitle}] `;
            setFormState((prev) => ({
              ...prev,
              notes: prev.notes.includes(ficheTitle) ? prev.notes : `${prefix}${prev.notes}`,
            }));
            setTransferNotice(
              lang === 'fr'
                ? `Fiche terrain « ${ficheTitle} » ajoutée à votre demande.`
                : `Ficha de terreno "${ficheTitle}" adicionada ao seu pedido.`
            );
            onNavigate('home', 'diagnostico');
          }}
        />
      </Suspense>

      {/* Lean Success Story Deep-Dive Modal */}
      {selectedCaseIdx !== null && t.cases.items[selectedCaseIdx] && (() => {
        const activeCase = t.cases.items[selectedCaseIdx];
        const totalCases = t.cases.items.length;
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            onClick={() => setSelectedCaseIdx(null)}
            className="fixed inset-0 z-50 bg-opex-dark/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              ref={caseModalRef}
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto border border-slate-200 shadow-2xl focus:outline-none"
            >
              {/* Banner Photo with Measured Scrim */}
              <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-slate-900">
                <ResilientImage
                  src={activeCase.image || CASE_IMAGES[selectedCaseIdx % CASE_IMAGES.length]}
                  alt={`${activeCase.sector} — ${activeCase.title}`}
                  fallbackLabel={activeCase.sector}
                  useWebp={false}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-opex-dark via-opex-dark/55 to-black/20" />
                <button
                  type="button"
                  onClick={() => setSelectedCaseIdx(null)}
                  aria-label={lang === 'fr' ? 'Fermer' : 'Fechar'}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-opex-dark/75 hover:bg-opex-dark text-white border border-white/20 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300 mb-1.5">
                    <span className="font-semibold text-opex-orange-bright">{activeCase.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCase.meta}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCase.method}</span>
                  </div>
                  <h3 id="case-study-modal-title" className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    {activeCase.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-7">
                {/* Industrial Context Metadata Grid */}
                <div className="grid sm:grid-cols-12 gap-4 pb-6 border-b border-slate-200">
                  <div className="sm:col-span-6">
                    <p className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
                      {t.cases.modalContextLabel}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed mt-1">{activeCase.context}</p>
                  </div>
                  <div className="sm:col-span-3">
                    <p className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
                      {t.cases.modalDurationLabel}
                    </p>
                    <p className="font-mono font-bold text-sm text-opex-dark mt-1 tabular-nums">{activeCase.duration}</p>
                  </div>
                  <div className="sm:col-span-3">
                    <p className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
                      {t.cases.modalScopeLabel}
                    </p>
                    <p className="text-sm font-semibold text-opex-dark mt-1">{activeCase.teamScope}</p>
                  </div>
                  {activeCase.objective && (
                    <div className="sm:col-span-12 pt-3 border-t border-slate-100">
                      <p className="text-xs font-mono font-semibold uppercase tracking-wider text-opex-orange">
                        {t.cases.modalObjectiveLabel}
                      </p>
                      <p className="text-sm font-medium text-slate-900 leading-relaxed mt-1">{activeCase.objective}</p>
                    </div>
                  )}
                </div>

                {/* Quantified KPI Impact Row */}
                <div>
                  <p className="text-xs font-mono font-semibold uppercase tracking-wider text-opex-orange mb-3">
                    {t.cases.modalResultsTitle}
                  </p>
                  <div
                    className={`grid gap-4 ${
                      activeCase.kpis.length === 2
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1 sm:grid-cols-3'
                    }`}
                  >
                    {activeCase.kpis.map((k) => (
                      <div key={k.label} className="bg-opex-dark text-white rounded-xl p-4 border border-slate-800">
                        <p className="font-mono font-bold text-xl sm:text-2xl text-opex-orange-glow tabular-nums">{k.value}</p>
                        <p className="text-xs font-semibold text-white mt-1">{k.label}</p>
                        <p className="text-xs font-mono text-slate-400 mt-0.5 tabular-nums">{k.delta}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Before vs Gemba Intervention Comparison */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-opex-bg rounded-xl p-5 border border-slate-200 space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
                      {t.cases.modalBeforeTitle}
                    </h4>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {activeCase.beforeItems.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <X className="w-4 h-4 text-opex-slate shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-opex-orange">
                      {t.cases.modalActionsTitle}
                    </h4>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {activeCase.interventionItems.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-opex-orange shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {activeCase.sustain && (
                  <div className="bg-opex-bg rounded-xl p-4 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                        {t.cases.modalSustainLabel}
                      </p>
                      <p className="text-sm text-slate-700 mt-0.5 leading-relaxed">{activeCase.sustain}</p>
                    </div>
                    {(activeCase.legal || t.cases.disclaimer) && (
                      <p className="text-[11px] text-slate-500 sm:text-right shrink-0 max-w-xs">
                        {activeCase.legal || t.cases.disclaimer}
                      </p>
                    )}
                  </div>
                )}

                {/* Modal Stepper & Primary CTA */}
                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCaseIdx((selectedCaseIdx - 1 + totalCases) % totalCases)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{t.cases.modalPrev}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedCaseIdx((selectedCaseIdx + 1) % totalCases)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{t.cases.modalNext}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTransferCaseToForm(activeCase.sector, activeCase.title)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-sm font-semibold transition-colors cursor-pointer sm:whitespace-nowrap text-center leading-snug"
                  >
                    <span>{activeCase.cta || t.cases.modalCta}</span>
                    {!activeCase.cta?.includes('→') && <ArrowRight className="w-4 h-4 shrink-0" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {catalogOpen && (
        <Suspense fallback={null}>
          <ToolsCatalogModal
            open={catalogOpen}
            lang={lang}
            onChangeLang={onChangeLang}
            onClose={() => setCatalogOpen(false)}
            onDeployTool={(toolTitle) => {
              setCatalogOpen(false);
              const prefix =
                lang === 'fr'
                  ? `[Fiche terrain ciblée : ${toolTitle}] `
                  : `[Ficha de terreno selecionada: ${toolTitle}] `;
              setFormState((prev) => ({
                ...prev,
                notes: prev.notes.includes(toolTitle) ? prev.notes : `${prefix}${prev.notes}`,
              }));
              setTransferNotice(
                lang === 'fr'
                  ? `Fiche terrain « ${toolTitle} » ajoutée à votre demande.`
                  : `Ficha de terreno "${toolTitle}" adicionada ao seu pedido.`
              );
              onNavigate('home', 'diagnostico');
            }}
          />
        </Suspense>
      )}

      {/* 8. DIAGNOSTIC FORM & FAQ */}
      <section id="diagnostico" className="py-20 lg:py-24 bg-white scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="rounded-2xl border border-slate-200 overflow-hidden bg-opex-bg">
            <div className="bg-opex-dark text-white grid lg:grid-cols-12 items-stretch border-b border-slate-800">
              <div className="lg:col-span-7 px-6 sm:px-10 py-8 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-xs font-mono font-semibold text-opex-orange-bright uppercase tracking-wider">
                    {t.form.kicker}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-2">
                    {t.form.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">{t.form.subtitle}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={CALENDAR_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>{lang === 'fr' ? 'Contacter via l’Agenda Direct' : 'Contactar via Calendário Direto'}</span>
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5 relative min-h-[210px] lg:min-h-full bg-slate-900 overflow-hidden">
                <ResilientImage
                  src={DIAG_BRIEFING_IMAGE}
                  alt={
                    lang === 'fr'
                      ? 'Directeur d’usine et conseiller Lean examinant une cartographie VSM en atelier'
                      : 'Diretor industrial e consultor Lean a analisar mapeamento VSM na fábrica'
                  }
                  fallbackLabel="OpEx Lean · Gemba Briefing"
                  useWebp={false}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-opex-dark/80 via-opex-dark/25 to-transparent lg:block hidden" />
                <div className="absolute inset-0 bg-gradient-to-t from-opex-dark/70 via-transparent to-transparent lg:hidden" />
              </div>
            </div>

            {!submittedData ? (
              <form noValidate onSubmit={handleFormSubmit} className="p-6 sm:p-10 space-y-6">
                {transferNotice && !formError && (
                  <div
                    role="status"
                    className="p-3.5 rounded-xl bg-opex-orange-soft border border-opex-orange/30 text-opex-dark text-xs sm:text-sm font-medium flex items-center justify-between gap-3"
                  >
                    <span>{transferNotice}</span>
                    <button
                      type="button"
                      onClick={() => setTransferNotice(null)}
                      aria-label={lang === 'fr' ? 'Fermer' : 'Fechar'}
                      className="text-opex-orange hover:text-opex-dark cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                {formError && (
                  <div role="alert" className="p-4 rounded-xl bg-opex-orange-soft border border-opex-orange text-opex-dark text-sm font-semibold">
                    {formError}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="f-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      {t.form.nameLabel}
                    </label>
                    <input
                      id="f-name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(invalidFields.name)}
                      value={formState.name}
                      onChange={(e) => {
                        setFormState({ ...formState, name: e.target.value });
                        if (invalidFields.name) setInvalidFields((prev) => ({ ...prev, name: false }));
                      }}
                      placeholder={t.form.namePh}
                      className={`w-full px-4 py-3 rounded-lg border bg-white text-sm text-slate-900 focus:outline-none focus:border-opex-orange ${
                        invalidFields.name ? 'border-opex-orange ring-1 ring-opex-orange/30' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="f-company" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      {t.form.companyLabel}
                    </label>
                    <input
                      id="f-company"
                      type="text"
                      autoComplete="organization"
                      required
                      aria-invalid={Boolean(invalidFields.company)}
                      value={formState.company}
                      onChange={(e) => {
                        setFormState({ ...formState, company: e.target.value });
                        if (invalidFields.company) setInvalidFields((prev) => ({ ...prev, company: false }));
                      }}
                      placeholder={t.form.companyPh}
                      className={`w-full px-4 py-3 rounded-lg border bg-white text-sm text-slate-900 focus:outline-none focus:border-opex-orange ${
                        invalidFields.company ? 'border-opex-orange ring-1 ring-opex-orange/30' : 'border-slate-300'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="f-email" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      {t.form.emailLabel}
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(invalidFields.email)}
                      value={formState.email}
                      onChange={(e) => {
                        setFormState({ ...formState, email: e.target.value });
                        if (invalidFields.email) setInvalidFields((prev) => ({ ...prev, email: false }));
                      }}
                      placeholder={t.form.emailPh}
                      className={`w-full px-4 py-3 rounded-lg border bg-white text-sm text-slate-900 focus:outline-none focus:border-opex-orange ${
                        invalidFields.email ? 'border-opex-orange ring-1 ring-opex-orange/30' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="f-phone" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      {t.form.phoneLabel}
                    </label>
                    <input
                      id="f-phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      aria-invalid={Boolean(invalidFields.phone)}
                      value={formState.phone}
                      onChange={(e) => {
                        setFormState({ ...formState, phone: e.target.value });
                        if (invalidFields.phone) setInvalidFields((prev) => ({ ...prev, phone: false }));
                      }}
                      placeholder={t.form.phonePh}
                      className={`w-full px-4 py-3 rounded-lg border bg-white text-sm text-slate-900 focus:outline-none focus:border-opex-orange ${
                        invalidFields.phone ? 'border-opex-orange ring-1 ring-opex-orange/30' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="f-region" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      {t.form.regionLabel}
                    </label>
                    <select
                      id="f-region"
                      value={formState.region}
                      onChange={(e) => setFormState({ ...formState, region: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-opex-orange"
                    >
                      {t.form.regions.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="f-size" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      {t.form.sizeLabel}
                    </label>
                    <select
                      id="f-size"
                      value={formState.size}
                      onChange={(e) => setFormState({ ...formState, size: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-opex-orange"
                    >
                      {t.form.sizes.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="f-priority" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      {t.form.priorityLabel}
                    </label>
                    <select
                      id="f-priority"
                      value={formState.priority}
                      onChange={(e) => setFormState({ ...formState, priority: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-opex-orange"
                    >
                      {t.form.priorities.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="f-notes" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    {t.form.notesLabel}
                  </label>
                  <textarea
                    id="f-notes"
                    rows={3}
                    value={formState.notes}
                    onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                    placeholder={t.form.notesPh}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-opex-orange"
                  />
                </div>

                <div className="space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-4 rounded-lg bg-opex-orange hover:bg-opex-orange-hover disabled:opacity-60 disabled:cursor-wait text-white font-bold text-base transition-colors cursor-pointer"
                  >
                    {isSubmitting ? t.form.submitting : t.form.submit}
                  </button>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-opex-orange shrink-0" />
                      <span>{t.form.privacyNote}</span>
                    </span>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-slate-900 hover:underline">
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              </form>
            ) : (
              <div className="p-8 sm:p-12 text-center space-y-6">
                <div className="w-14 h-14 bg-opex-orange-soft text-opex-orange rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-opex-dark">{t.form.confTitle}</h3>
                  <p className="text-sm text-slate-600 mt-2 max-w-lg mx-auto">{t.form.confDesc}</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5 max-w-md mx-auto text-left text-sm space-y-2 text-slate-800">
                  {submittedRefId && (
                    <p className="font-mono text-xs text-opex-orange font-bold pb-2 border-b border-slate-100">
                      {t.form.refLabel}: {submittedRefId}
                    </p>
                  )}
                  <p><strong>{t.form.labels.contact}:</strong> {submittedData.name}</p>
                  <p><strong>{t.form.labels.company}:</strong> {submittedData.company}</p>
                  <p><strong>{t.form.labels.email}:</strong> {submittedData.email}</p>
                  <p><strong>{t.form.labels.phone}:</strong> {submittedData.phone}</p>
                  <p><strong>{t.form.labels.zone}:</strong> {submittedData.region} ({submittedData.size})</p>
                  <p><strong>{t.form.labels.challenge}:</strong> {submittedData.priority}</p>
                  {submittedData.notes && <p><strong>{t.form.labels.notes}:</strong> {submittedData.notes}</p>}
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={CALENDAR_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-semibold text-sm transition-colors"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>{lang === 'fr' ? 'Agenda Direct Armandino' : 'Calendário Direto'}</span>
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildSummaryText(submittedData))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-lg bg-opex-whatsapp hover:bg-opex-whatsapp-hover text-opex-dark font-bold text-sm transition-colors"
                  >
                    {t.form.confWa}
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                      lang === 'fr'
                        ? `Diagnostic Flash OpEx Lean - ${submittedData.company}`
                        : `Diagnóstico Flash OpEx Lean - ${submittedData.company}`
                    )}&body=${encodeURIComponent(buildSummaryText(submittedData))}`}
                    className="px-5 py-3 rounded-lg bg-opex-dark hover:bg-slate-800 text-white font-semibold text-sm transition-colors"
                  >
                    {t.form.confMail}
                  </a>
                </div>

                <div className="flex items-center justify-center gap-6 text-xs">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 font-semibold text-opex-orange hover:underline cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedSummary ? t.form.confCopied : t.form.confCopy}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setSubmittedRefId(null);
                      setCopiedSummary(false);
                    }}
                    className="font-medium text-slate-500 hover:text-slate-900 underline cursor-pointer"
                  >
                    {t.form.confReset}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* FAQ */}
          <div id="faq" className="space-y-6 scroll-mt-24">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-opex-orange">{t.faq.kicker}</p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-opex-dark">{t.faq.title}</h2>
              {t.faq.subtitle && (
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{t.faq.subtitle}</p>
              )}
            </div>

            {t.faq.categories && (
              <div className="flex flex-wrap items-center gap-2 pt-1" role="tablist" aria-label="Categorias FAQ">
                {t.faq.categories.map((cat) => {
                  const isSelected = activeFaqCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setActiveFaqCategory(cat.id);
                        setOpenFaqIdx(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-opex-dark text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-opex-dark'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {t.faq.items
                .filter((item) => activeFaqCategory === 'all' || item.category === activeFaqCategory)
                .map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  const answerId = `faq-answer-${idx}`;
                  const categoryObj = t.faq.categories?.find((c) => c.id === item.category);
                  return (
                    <div key={item.q} className="py-2">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        className="w-full py-3.5 flex items-start justify-between gap-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-opex-orange"
                      >
                        <div className="space-y-1">
                          {categoryObj && activeFaqCategory === 'all' && (
                            <span className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-opex-orange">
                              {categoryObj.label}
                            </span>
                          )}
                          <h3
                            className={`font-semibold text-base transition-colors leading-snug ${
                              isOpen ? 'text-opex-orange' : 'text-opex-dark group-hover:text-opex-orange'
                            }`}
                          >
                            {item.q}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-opex-orange' : 'text-slate-400 group-hover:text-slate-700'
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div id={answerId} className="pb-5 pr-8 pl-1">
                          <p className="text-sm text-slate-700 leading-relaxed bg-opex-bg p-4 rounded-xl border border-slate-200/70">
                            {item.a}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
