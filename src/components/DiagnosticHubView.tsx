import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, X } from 'lucide-react';
import { AppView, Language } from '../types';
import { CALENDAR_CONTACT_URL } from '../data/homeData';
import { useModalA11y } from '../utils/useModalA11y';
import {
  DiagnosticExportData,
  copyDiagnosticSummary,
  exportDiagnosticPdf,
} from '../utils/diagnosticExport';

interface DiagnosticHubViewProps {
  lang: Language;
  initialToolId?: string | null;
  onSelectTool?: (toolId: string | null) => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

interface HubAuditItem {
  id: string;
  num: string;
  file: string;
  scope: Record<Language, string>;
  duration: string;
  questions: string;
  domain: Record<Language, string>;
  title: Record<Language, string>;
  desc: Record<Language, string>;
  tags: Record<Language, string[]>;
}

const HUB_AUDITS: HubAuditItem[] = [
  {
    id: 'maturidade-lean',
    num: '01',
    file: 'maturidade-lean.html',
    scope: { pt: '6 Eixos Lean', fr: '6 Axes Lean' },
    duration: '~5–10 min',
    questions: '30',
    domain: {
      pt: 'EXCELÊNCIA OPERACIONAL · SISTEMA LEAN',
      fr: 'EXCELLENCE OPÉRATIONNELLE · SYSTÈME LEAN',
    },
    title: {
      pt: 'Maturidade Lean & Operacional',
      fr: 'Maturité Lean & Opérationnelle',
    },
    desc: {
      pt: 'Avalie a aplicação real do sistema Lean no chão de fábrica: alinhamento estratégico, 5S e padrões, fluxo puxado, Jidoka, resolução de problemas e impacto nos resultados.',
      fr: "Évaluez l'application réelle du système Lean en atelier : alignement stratégique, 5S et standards, flux tiré, Jidoka, résolution de problèmes et impact sur les résultats.",
    },
    tags: {
      pt: ['5S & Padrões', 'VSM & Fluxo Puxado', 'Jidoka', 'A3 & PDCA'],
      fr: ['5S & Standards', 'VSM & Flux Tiré', 'Jidoka', 'A3 & PDCA'],
    },
  },
  {
    id: 'lideranca',
    num: '02',
    file: 'lideranca.html',
    scope: { pt: '5 Pilares', fr: '5 Piliers' },
    duration: '~5–10 min',
    questions: '25',
    domain: {
      pt: 'LIDERANÇA & CULTURA GERENCIAL',
      fr: 'LEADERSHIP & CULTURE MANAGÉRIALE',
    },
    title: {
      pt: 'Liderança & Estilo de Gestão',
      fr: 'Leadership & Style de Management',
    },
    desc: {
      pt: 'Diagnostique a postura da gestão no terreno: presença no Gemba, rituais AIC diários, autonomia das equipas, segurança psicológica e desenvolvimento de competências.',
      fr: 'Diagnostiquez la posture du management sur le terrain : présence au Gemba, rituels courts quotidiens, autonomie des équipes, sécurité psychologique et développement des compétences.',
    },
    tags: {
      pt: ['Gemba Walk', 'Rituais Diários & Quadro Visual', 'Autonomia', 'Cultura Sem Culpa'],
      fr: ['Gemba Walk', 'Rituels Courts & Management Visuel', 'Autonomie', 'Culture Sans Blâme'],
    },
  },
  {
    id: 'planeamento',
    num: '03',
    file: 'planeamento.html',
    scope: { pt: '5 Pilares', fr: '5 Piliers' },
    duration: '~5–10 min',
    questions: '25',
    domain: {
      pt: 'SUPPLY CHAIN & FLUXOS',
      fr: 'SUPPLY CHAIN & FLUX',
    },
    title: {
      pt: 'Planeamento Integrado',
      fr: 'Planification Intégrée',
    },
    desc: {
      pt: 'Diagnostique a sincronização entre procura comercial, PIC (S&OP), MPS, sequenciamento de fábrica, fiabilidade dos dados mestres e nível de serviço OTIF.',
      fr: 'Diagnostiquez la synchronisation entre demande commerciale, PIC (S&OP), PDP (MPS), ordonnancement atelier, fiabilité des données et taux de service OTIF.',
    },
    tags: {
      pt: ['PIC (S&OP)', 'MPS / APS', 'Programação Fina', 'Fiabilidade Dados'],
      fr: ['PIC (S&OP)', 'PDP / APS', 'Ordonnancement Fin', 'Fiabilité Données'],
    },
  },
  {
    id: 'compras',
    num: '04',
    file: 'compras.html',
    scope: { pt: '5 Pilares', fr: '5 Piliers' },
    duration: '~5–10 min',
    questions: '25',
    domain: {
      pt: 'COMPRAS & CUSTOS',
      fr: 'ACHATS & COÛTS',
    },
    title: {
      pt: 'Compras & Aprovisionamento',
      fr: 'Achats & Approvisionnements',
    },
    desc: {
      pt: 'Avalie a maturidade na gestão de categorias, negociação TCO, desempenho de fornecedores, controlo de stocks e proteção da margem bruta.',
      fr: 'Évaluez la maturité sur la gestion par catégories, la négociation coût global (TCO), la performance fournisseurs, la maîtrise des stocks et la marge brute.',
    },
    tags: {
      pt: ['TCO & Poupanças', 'Fornecedores', 'Contratos', 'Aprovisionamento'],
      fr: ['TCO & Économies', 'Fournisseurs', 'Contrats', 'Approvisionnement'],
    },
  },
  {
    id: 'manutencao',
    num: '05',
    file: 'manutencao.html',
    scope: { pt: '6 Eixos', fr: '6 Axes' },
    duration: '~8 min',
    questions: '30',
    domain: {
      pt: 'FIABILIDADE & ATIVOS',
      fr: 'FIABILITÉ & ACTIFS',
    },
    title: {
      pt: 'Manutenção TPM & TRS',
      fr: 'Maintenance TPM & TRS',
    },
    desc: {
      pt: 'Identifique perdas de disponibilidade, avarias crónicas, tempos de setup (SMED) e maturidade da manutenção autónoma e preventiva para libertar capacidade.',
      fr: 'Identifiez les pertes de disponibilité, pannes chroniques, temps de changement de série (SMED) et maturité TPM pour libérer de la capacité.',
    },
    tags: {
      pt: ['OEE / TRS', 'TPM Autónoma', 'SMED', 'MTBF / MTTR'],
      fr: ['TRS / OEE', 'TPM Autonome', 'SMED', 'MTBF / MTTR'],
    },
  },
  {
    id: 'qualidade',
    num: '06',
    file: 'qualidade.html',
    scope: { pt: '5 Pilares', fr: '5 Piliers' },
    duration: '~5–10 min',
    questions: '25',
    domain: {
      pt: 'QUALIDADE & MARGEM',
      fr: 'QUALITÉ & MARGE',
    },
    title: {
      pt: 'Qualidade Terreno & CNQ',
      fr: 'Qualité Terrain & CNQ',
    },
    desc: {
      pt: 'Meça a capacidade de prevenir defeitos na fonte (Poka-Yoke), reduzir refugos e retrabalhos, tratar reclamações 8D e proteger a rentabilidade.',
      fr: 'Mesurez la capacité à prévenir les défauts à la source (Poka-Yoke), réduire rebuts et retouches, traiter les crises 8D et protéger la rentabilité.',
    },
    tags: {
      pt: ['CNQ / Refugos', 'Poka-Yoke', '8D & Causa-Raiz', 'FPY / SPC'],
      fr: ['CNQ / Rebuts', 'Poka-Yoke', '8D & Cause Racine', 'FPY / SPC'],
    },
  },
];

export function DiagnosticHubView({
  lang,
  initialToolId = null,
  onSelectTool,
  onNavigate,
}: DiagnosticHubViewProps) {
  const isFr = lang === 'fr';
  const [activeToolId, setActiveToolId] = useState<string | null>(initialToolId);
  const [iframeLoading, setIframeLoading] = useState<boolean>(Boolean(initialToolId));
  const [iframeHeight, setIframeHeight] = useState<number>(920);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedCardImgs, setFailedCardImgs] = useState<Record<string, boolean>>({});
  const [toolModal, setToolModal] = useState<{
    title: string;
    principleTag: Record<Language, string>;
    pt: { what: string; when: string; impact: string };
    fr: { what: string; when: string; impact: string };
  } | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const toolModalRef = useRef<HTMLDivElement | null>(null);

  useModalA11y(Boolean(toolModal), toolModalRef, () => setToolModal(null));

  useEffect(() => {
    setActiveToolId(initialToolId ?? null);
    setToolModal(null);
    if (initialToolId) setIframeLoading(true);
  }, [initialToolId]);

  const selectTool = (toolId: string | null) => {
    setToolModal(null);
    if (toolId) setIframeLoading(true);
    setActiveToolId(toolId);
    onSelectTool?.(toolId);
  };

  const activeTool = activeToolId
    ? HUB_AUDITS.find((a) => a.id === activeToolId) ?? null
    : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeToolId]);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  // Scroll host window cleanly, handle PDF/copy exports, or open parent-level tool modal
  useEffect(() => {
    (window as any).opexExportDiagnosticPdf = exportDiagnosticPdf;
    (window as any).opexCopyDiagnosticSummary = copyDiagnosticSummary;

    const handleMessage = (event: MessageEvent) => {
      const iframe = iframeRef.current;
      if (!iframe || event.source !== iframe.contentWindow) return;

      if (event.data?.type === 'OPEX_EXPORT_DIAGNOSTIC_PDF' && event.data?.payload) {
        exportDiagnosticPdf(event.data.payload as DiagnosticExportData);
      } else if (event.data?.type === 'OPEX_COPY_DIAGNOSTIC_SUMMARY' && event.data?.payload) {
        copyDiagnosticSummary(event.data.payload as DiagnosticExportData);
      } else if (event.data?.type === 'OPEX_IFRAME_SCROLL') {
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if (doc?.body) {
          const nextHeight = Math.max(doc.body.offsetHeight || 0, 780);
          setIframeHeight(nextHeight);
        }
        const rect = iframe.getBoundingClientRect();
        const offsetTop = Number(event.data.offsetTop) || 0;
        const targetY = window.scrollY + rect.top + offsetTop - 80;
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      } else if (event.data?.type === 'OPEX_OPEN_TOOL_MODAL' && event.data?.spec) {
        const spec = event.data.spec;
        if (spec?.title && spec?.pt && spec?.fr) {
          setToolModal({
            title: String(spec.title),
            principleTag: {
              pt: String(spec.principleTag?.pt || ''),
              fr: String(spec.principleTag?.fr || ''),
            },
            pt: {
              what: String(spec.pt.what || ''),
              when: String(spec.pt.when || ''),
              impact: String(spec.pt.impact || ''),
            },
            fr: {
              what: String(spec.fr.what || ''),
              when: String(spec.fr.when || ''),
              impact: String(spec.fr.impact || ''),
            },
          });
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
      delete (window as any).opexExportDiagnosticPdf;
      delete (window as any).opexCopyDiagnosticSummary;
    };
  }, []);

  // Sync navbar language changes into the loaded same-origin diagnostic iframe
  useEffect(() => {
    const win = iframeRef.current?.contentWindow as
      | (Window & { setLanguage?: (l: 'pt' | 'fr') => void })
      | null
      | undefined;
    if (win && typeof win.setLanguage === 'function') {
      try {
        win.setLanguage(lang);
      } catch {
        // ignore if iframe not yet initialized
      }
    }
  }, [lang]);

  const handleIframeLoad = () => {
    setIframeLoading(false);
    cleanupRef.current?.();
    cleanupRef.current = null;

    const iframe = iframeRef.current;
    if (!iframe) return;

    try {
      const win = iframe.contentWindow as
        | (Window & {
            setLanguage?: (l: 'pt' | 'fr') => void;
            opexExportDiagnosticPdf?: (d: DiagnosticExportData) => boolean;
            opexCopyDiagnosticSummary?: (d: DiagnosticExportData) => Promise<boolean>;
          })
        | null;
      const doc = iframe.contentDocument || win?.document;
      if (!doc) return;

      if (win) {
        if (typeof win.setLanguage === 'function') {
          win.setLanguage(lang);
        }
        win.opexExportDiagnosticPdf = exportDiagnosticPdf;
        win.opexCopyDiagnosticSummary = copyDiagnosticSummary;
      }

      // Hide standalone topbar and standalone index.html back-links inside embedded iframe
      doc.documentElement.classList.add('is-embedded');
      doc.querySelectorAll('a[href="index.html"]').forEach((anchor) => {
        (anchor as HTMLElement).style.display = 'none';
      });

      // Prevent min-h-screen inside iframe from feeding back into iframe height and unify background
      if (doc.body) {
        doc.body.style.minHeight = '0px';
        doc.body.style.height = 'auto';
        doc.body.style.backgroundColor = 'var(--opex-bg, #F4F4F5)';
      }
      if (doc.documentElement) {
        doc.documentElement.style.height = 'auto';
        doc.documentElement.style.backgroundColor = 'var(--opex-bg, #F4F4F5)';
      }

      let lastHeight = 0;
      let timerId = 0;

      const measure = () => {
        if (!doc.body) return;
        const next = Math.max(doc.body.offsetHeight || 0, 780);
        if (Math.abs(next - lastHeight) > 8) {
          lastHeight = next;
          setIframeHeight(next);
        }
      };

      const scheduleMeasure = () => {
        if (timerId) window.clearTimeout(timerId);
        timerId = window.setTimeout(measure, 120);
      };

      measure();
      const settleTimer = window.setTimeout(measure, 350);

      window.addEventListener('resize', scheduleMeasure);
      win?.addEventListener('click', scheduleMeasure);
      win?.addEventListener('change', scheduleMeasure);

      cleanupRef.current = () => {
        if (timerId) window.clearTimeout(timerId);
        window.clearTimeout(settleTimer);
        window.removeEventListener('resize', scheduleMeasure);
        win?.removeEventListener('click', scheduleMeasure);
        win?.removeEventListener('change', scheduleMeasure);
      };
    } catch {
      // ignore cross-context edge cases
    }
  };

  if (activeTool) {
    const embeddedUrl = `/diagnosticos/${activeTool.file}?embedded=1${isFr ? '&lang=fr' : ''}`;

    return (
      <div className="bg-opex-bg min-h-screen flex flex-col">
        {/* Sub-bar with Back to Hub & Quick Switcher */}
        <div className="bg-opex-dark text-white border-b-2 border-opex-orange no-print">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => selectTool(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-xs font-mono font-bold uppercase transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isFr ? 'Hub des Outils' : 'Hub Diagnósticos'}</span>
              </button>
              <span className="text-slate-500 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-xs font-bold text-opex-orange-bright">
                {activeTool.num}
              </span>
              <span className="font-display font-bold text-sm text-white">
                {activeTool.title[lang]}
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-1">
              {HUB_AUDITS.map((tool) => {
                const isCurrent = tool.id === activeTool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => selectTool(tool.id)}
                    title={tool.title[lang]}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-opex-orange text-white'
                        : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
                    }`}
                  >
                    {tool.num}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="relative flex-1">
          {iframeLoading && (
            <div
              role="status"
              aria-live="polite"
              className="absolute inset-0 z-10 bg-opex-bg px-4 sm:px-6 lg:px-8 py-12"
            >
              <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
                <div className="h-32 rounded-2xl bg-slate-200/80 border border-slate-300/60" />
                <div className="h-56 rounded-2xl bg-white border border-slate-200" />
                <div className="h-56 rounded-2xl bg-white border border-slate-200" />
                <p className="text-center font-mono text-xs text-slate-500">
                  {isFr ? 'Chargement de l’outil de diagnostic...' : 'A carregar ferramenta de diagnóstico...'}
                </p>
              </div>
            </div>
          )}
          <iframe
            ref={iframeRef}
            key={activeTool.id}
            src={embeddedUrl}
            onLoad={handleIframeLoad}
            title={activeTool.title[lang]}
            className="w-full border-0 bg-opex-bg block"
            style={{ height: `${iframeHeight}px`, minHeight: '85vh' }}
          />
        </div>

        {/* Viewport-centered Tool Drawer Modal triggered from embedded diagnostic */}
        {toolModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="hub-tool-modal-title"
            onClick={() => setToolModal(null)}
            className="fixed inset-0 z-50 bg-opex-dark/80 backdrop-blur-[1px] flex items-center justify-center p-4 overflow-y-auto no-print"
          >
            <div
              ref={toolModalRef}
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-lg rounded-xl border-2 border-opex-dark shadow-2xl overflow-hidden focus:outline-none my-auto"
            >
              <div className="bg-[#1E2229] text-white px-5 py-4 flex items-center justify-between gap-4 border-b-2 border-[#D75700]">
                <div>
                  <span className="font-mono text-[11px] text-opex-orange-bright font-bold uppercase tracking-wider">
                    {toolModal.principleTag[lang]}
                  </span>
                  <h3 id="hub-tool-modal-title" className="font-display font-extrabold text-lg text-white mt-0.5">
                    {toolModal.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setToolModal(null)}
                  aria-label={isFr ? 'Fermer' : 'Fechar'}
                  className="w-8 h-8 rounded bg-opex-slate hover:bg-[#D75700] text-white font-mono font-bold flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-3.5 text-sm text-opex-slate">
                <div className="p-3.5 rounded-lg bg-opex-bg/70 border border-opex-border">
                  <div className="font-mono text-[11px] font-bold text-opex-dark uppercase mb-1">
                    {isFr ? 'QU’EST-CE QUE C’EST' : 'O QUE É'}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">{toolModal[lang].what}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-opex-bg/70 border border-opex-border">
                  <div className="font-mono text-[11px] font-bold text-opex-dark uppercase mb-1">
                    {isFr ? 'QUAND L’APPLIQUER' : 'QUANDO APLICAR'}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">{toolModal[lang].when}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#1E2229] text-white border-l-4 border-l-[#D75700]">
                  <div className="font-mono text-[11px] font-bold text-opex-orange-bright uppercase mb-1">
                    {isFr ? 'EXEMPLE & IMPACT SUR LE GEMBA' : 'EXEMPLO & IMPACTO NO GEMBA'}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">{toolModal[lang].impact}</p>
                </div>
              </div>

              <div className="bg-opex-bg px-5 py-3 border-t border-opex-border flex justify-end">
                <button
                  type="button"
                  onClick={() => setToolModal(null)}
                  className="px-4 py-1.5 rounded bg-[#1E2229] hover:bg-[#D75700] text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                >
                  {isFr ? 'Fermer' : 'Fechar'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-opex-bg min-h-screen text-opex-dark">
      {/* Hero Section */}
      <section className="bg-[#1E2229] text-white pt-8 pb-12 sm:pt-10 sm:pb-14 px-4 sm:px-6 lg:px-8 border-b-4 border-[#D75700]">
        <div className="max-w-7xl mx-auto">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-opex-orange-bright transition-colors cursor-pointer whitespace-nowrap mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isFr ? 'Retour à l’accueil' : 'Voltar ao início'}</span>
          </button>
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center px-3 py-1 rounded bg-[#D75700] text-white font-mono text-[11px] font-bold uppercase tracking-widest mb-4">
                {isFr ? 'HUB DIAGNOSTICS OPEX LEAN · 6 OUTILS' : 'HUB DIAGNÓSTICOS OPEX LEAN · 6 FERRAMENTAS'}
              </div>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight max-w-4xl mb-3">
                {isFr
                  ? 'Diagnostic Rapide de Maturité OpEx'
                  : 'Diagnóstico Rápido de Maturidade OpEx'}
              </h1>
              <p className="text-opex-orange-bright font-semibold text-base sm:text-lg max-w-3xl leading-snug mb-4">
                {isFr
                  ? 'Identifiez vos plus grands gains d’efficacité en moins de 5 minutes.'
                  : 'Identifique onde estão os seus maiores ganhos de eficiência em menos de 5 minutos.'}
              </p>
              <p className="text-opex-text-on-dark-subtle text-sm sm:text-base max-w-3xl leading-relaxed mb-3">
                {isFr
                  ? 'Découvrez le niveau réel de maturité de votre opération en Lean, Excellence Opérationnelle, Supply Chain et Données. Répondez à un court questionnaire et recevez une lecture immédiate de vos points forts, goulets cachés et priorités d’action.'
                  : 'Descubra o nível real de maturidade da sua operação em Lean, Excelência Operacional, Supply Chain e Dados. Responda a um breve questionário e receba uma leitura imediata dos seus pontos fortes, gargalos ocultos e prioridades de ação.'}
              </p>
              <p className="text-opex-text-on-dark-subtle text-sm sm:text-base max-w-3xl leading-relaxed">
                {isFr
                  ? 'Une première photographie stratégique pour orienter vos décisions avant un diagnostic plus approfondi sur le terrain (Gemba) avec l’équipe OpEx Lean.'
                  : 'Uma primeira fotografia estratégica para orientar as suas decisões antes de um diagnóstico mais aprofundado no terreno (Gemba) com a equipa OpEx Lean.'}
              </p>
            </div>
            {!heroImgFailed && (
              <div className="lg:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-lg">
                <img
                  src="/src/assets/images/diag_gemba_briefing_1796113017013.jpg"
                  alt={
                    isFr
                      ? 'Directeur d’usine et conseiller Lean examinant des flux VSM en atelier'
                      : 'Diretor fabril e consultor Lean a analisar fluxos VSM na fábrica'
                  }
                  width={1280}
                  height={720}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-opex-dark/80 via-opex-dark/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs font-mono text-white">
                  <span className="text-opex-orange-bright font-bold uppercase tracking-wider">
                    {isFr ? '6 Audits · 3.50 Benchmark' : '6 Auditorias · Benchmark 3.50'}
                  </span>
                  <span className="text-slate-200">{isFr ? 'Lecture Gemba' : 'Leitura Gemba'}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Methodological Split Block */}
        <section className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-opex-dark text-white p-7 sm:p-8 rounded-lg border-t-4 border-opex-orange flex flex-col justify-between gap-6">
            <div>
              <p className="text-opex-orange-bright text-[11px] font-bold tracking-[1.2px] uppercase mb-2.5">
                {isFr ? 'MÉTHODE OPEX LEAN' : 'MÉTODO OPEX LEAN'}
              </p>
              <h2 className="font-display text-2xl font-extrabold leading-snug mb-3.5">
                {isFr
                  ? 'Lecture objective du terrain avant tout investissement'
                  : 'Leitura objetiva do terreno antes de qualquer investimento'}
              </h2>
              <p className="text-opex-text-on-dark-muted text-sm leading-relaxed">
                {isFr
                  ? 'Sans théorie de bureau. Chaque diagnostic mesure les pratiques réelles observées en atelier, en logistique ou aux achats pour exposer les goulots cachés et les pertes de capacité.'
                  : 'Sem teoria de prateleira. Cada diagnóstico mede práticas reais observadas no chão de fábrica, na logística ou nas compras para expor gargalos ocultos e perdas de capacidade.'}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 border border-opex-slate rounded-md bg-white/[0.03] divide-y sm:divide-y-0 sm:divide-x divide-opex-slate">
              <div className="p-4">
                <h3 className="text-opex-orange-bright text-[11px] font-bold tracking-wider uppercase mb-1.5">
                  {isFr ? 'AUTO-ÉVALUATION EN LIGNE' : 'AUTOAVALIAÇÃO ONLINE'}
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {isFr
                    ? "Diagnostic autonome en 5 à 10 minutes avec score par axe, graphique Radar et plan d'action initial."
                    : 'Diagnóstico autónomo em 5 a 10 minutos com pontuação por eixo, gráfico Radar e plano de ação inicial.'}
                </p>
              </div>
              <div className="p-4">
                <h3 className="text-opex-orange-bright text-[11px] font-bold tracking-wider uppercase mb-1.5">
                  {isFr ? 'IMMERSION GEMBA OPEX LEAN' : 'IMERSÃO GEMBA OPEX LEAN'}
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {isFr
                    ? 'Audit présentiel sur le terrain, chronométrage, analyse P&L et accompagnement direct des équipes.'
                    : 'Auditoria presencial no terreno, cronometragem, análise P&L e acompanhamento direto das equipas.'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-7 sm:p-8 rounded-lg border border-opex-border flex flex-col justify-between">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-opex-dark mb-5">
              {isFr
                ? 'Du diagnostic rapide au gain sur le P&L'
                : 'Do diagnóstico rápido ao ganho no P&L'}
            </h2>
            <div className="divide-y divide-opex-border-soft">
              {[
                {
                  num: '01',
                  title: {
                    pt: 'Escolha o perímetro a auditar',
                    fr: 'Choisissez le périmètre à auditer',
                  },
                  desc: {
                    pt: 'Maturidade Lean, Liderança & Cultura, Planeamento, Compras, Manutenção ou Qualidade.',
                    fr: 'Maturité Lean, Leadership & Culture, Planification, Achats, Maintenance ou Qualité.',
                  },
                },
                {
                  num: '02',
                  title: {
                    pt: 'Avalie 25 a 30 factos observáveis no terreno',
                    fr: 'Évaluez les faits observables sur le Gemba',
                  },
                  desc: {
                    pt: 'Escala rigorosa de 1 a 5 baseada no que acontece hoje no terreno, sem subjetividade.',
                    fr: 'Échelle rigoureuse de 1 à 5 basée sur ce qui se passe réellement sur le terrain, sans subjectivité.',
                  },
                },
                {
                  num: '03',
                  title: {
                    pt: 'Visualize desequilíbrios no Radar',
                    fr: 'Visualisez les déséquilibres sur le Radar',
                  },
                  desc: {
                    pt: 'Identifique de imediato os eixos abaixo do benchmark industrial (3.50 / 5.00).',
                    fr: 'Identifiez immédiatement les axes sous le benchmark industriel (3.50 / 5.00).',
                  },
                },
                {
                  num: '04',
                  title: {
                    pt: 'Execute o roteiro em 3 horizontes',
                    fr: 'Exécutez la feuille de route en 3 horizons',
                  },
                  desc: {
                    pt: 'Ações concretas a 30, 60 e 90 dias ligadas às fichas técnicas OpEx Lean.',
                    fr: 'Actions concrètes à 30, 60 et 90 jours reliées aux fiches techniques OpEx Lean.',
                  },
                },
              ].map((step) => (
                <div key={step.num} className="py-3.5 first:pt-0 last:pb-0 flex gap-3.5">
                  <span className="font-mono text-opex-orange font-bold text-sm min-w-[24px]">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-opex-dark mb-0.5">
                      {step.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-opex-slate">{step.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Field Visual Domain Strip */}
        <section aria-label={isFr ? 'Domaines d’application terrain' : 'Domínios de aplicação no terreno'} className="grid md:grid-cols-3 gap-5">
          {[
            {
              toolId: 'manutencao',
              img: '/src/assets/images/hub_tpm_maintenance_1796113015945.jpg',
              kicker: isFr ? '05 · Fiabilité & TRS' : '05 · Fiabilidade & TRS',
              title: isFr ? 'Maintenance TPM & SMED' : 'Manutenção TPM & SMED',
              alt: isFr
                ? 'Ingénieur fiabilité inspectant une broche CNC et un tableau TPM en atelier'
                : 'Engenheiro de fiabilidade a inspecionar máquina CNC e painel TPM na fábrica',
            },
            {
              toolId: 'planeamento',
              img: '/src/assets/images/hub_supply_kanban_1796113016373.jpg',
              kicker: isFr ? '03–04 · Flux & Achats' : '03–04 · Fluxo & Compras',
              title: isFr ? 'Flux Tiré, Kanban & S&OP' : 'Fluxo Puxado, Kanban & S&OP',
              alt: isFr
                ? 'Allée logistique Lean avec rayonnages Kanban et marquage au sol'
                : 'Corredor logístico Lean com prateleiras Kanban e marcação no solo',
            },
            {
              toolId: 'qualidade',
              img: '/src/assets/images/hub_quality_metrology_1796113015814.jpg',
              kicker: isFr ? '06 · Qualité & Zéro Défaut' : '06 · Qualidade & Zero Defeito',
              title: isFr ? 'Métrologie & Poka-Yoke' : 'Metrologia & Poka-Yoke',
              alt: isFr
                ? 'Contrôle métrologique de précision et gestion qualité en usine'
                : 'Controlo metrológico de precisão e gestão da qualidade fabril',
            },
          ].map((card) => (
            <button
              key={card.toolId}
              type="button"
              onClick={() => selectTool(card.toolId)}
              className="group relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-opex-dark border border-opex-border hover:border-opex-orange text-left cursor-pointer transition-all"
            >
              {!failedCardImgs[card.toolId] && (
                <img
                  src={card.img}
                  alt={card.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedCardImgs((prev) => ({ ...prev, [card.toolId]: true }))
                  }
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-opex-dark via-opex-dark/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-opex-orange-bright">
                  {card.kicker}
                </p>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <p className="font-display font-bold text-base text-white">{card.title}</p>
                  <ArrowRight className="w-4 h-4 text-opex-orange-bright shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </section>

        {/* Grid Header */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-2 pb-2.5 border-b-2 border-opex-border">
            <h2 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-wide text-opex-dark">
              {isFr ? 'OUTILS DE DIAGNOSTIC DISPONIBLES' : 'FERRAMENTAS DE DIAGNÓSTICO DISPONÍVEIS'}
            </h2>
            <span className="text-xs sm:text-[13px] font-bold text-opex-orange">
              {isFr ? '6 AUDITS · 100% GRATUIT' : '6 AUDITORIAS · 100% GRATUITO'}
            </span>
          </div>

          {/* 6 Audit Cards */}
          <div className="grid md:grid-cols-2 gap-5">
            {HUB_AUDITS.map((audit) => (
              <article
                key={audit.id}
                className="bg-white rounded-lg border border-opex-border hover:border-opex-orange hover:shadow-lg transition-all grid sm:grid-cols-[138px_1fr] overflow-hidden group"
              >
                <div className="bg-opex-dark text-white p-4 sm:p-5 flex sm:flex-col items-center sm:items-stretch justify-between border-b-[3px] sm:border-b-0 sm:border-r-[3px] border-opex-orange">
                  <div className="font-mono text-3xl font-bold text-opex-orange-bright leading-none">
                    {audit.num}
                  </div>
                  <div className="flex sm:flex-col gap-4 sm:gap-2.5 sm:mt-5">
                    <div>
                      <span className="block text-[10px] font-bold tracking-wider uppercase text-opex-orange-bright">
                        {isFr ? 'PÉRIMÈTRE' : 'ÂMBITO'}
                      </span>
                      <strong className="text-xs font-semibold text-white">
                        {audit.scope[lang]}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold tracking-wider uppercase text-opex-orange-bright">
                        {isFr ? 'DURÉE' : 'TEMPO'}
                      </span>
                      <strong className="text-xs font-semibold text-white">{audit.duration}</strong>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold tracking-wider uppercase text-opex-orange-bright">
                        {isFr ? 'QUESTIONS' : 'PERGUNTAS'}
                      </span>
                      <strong className="text-xs font-semibold text-white">
                        {audit.questions}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider uppercase text-opex-orange mb-1.5">
                      {audit.domain[lang]}
                    </p>
                    <h3 className="font-display text-xl font-extrabold text-opex-dark leading-snug mb-2.5">
                      {audit.title[lang]}
                    </h3>
                    <p className="text-[13.5px] text-opex-slate leading-relaxed mb-4">
                      {audit.desc[lang]}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {audit.tags[lang].map((tag) => (
                        <span
                          key={tag}
                          className="bg-opex-surface-subtle text-opex-slate text-[11.5px] font-semibold px-2.5 py-1 rounded border border-opex-border-chip"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectTool(audit.id)}
                    className="inline-flex items-center gap-2 text-left text-[13.5px] font-bold text-opex-dark group-hover:text-opex-orange transition-colors cursor-pointer pt-1"
                  >
                    <span>
                      {isFr ? 'Démarrer le diagnostic' : 'Iniciar diagnóstico'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-opex-orange transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Operational Note Banner + Meet CTA */}
        <div className="bg-white border border-opex-border border-t-2 border-t-opex-orange rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13.5px] text-opex-slate">
          <div>
            <strong className="text-opex-dark">
              {isFr ? 'Note opérationnelle : ' : 'Nota operacional: '}
            </strong>
            <span>
              {isFr
                ? 'Ces auto-évaluations fournissent une première lecture structurée pour prioriser les chantiers terrain. Elles ne remplacent pas un audit présentiel sur le Gemba ni une analyse financière détaillée.'
                : 'Estas autoavaliações fornecem uma primeira leitura estruturada para priorizar frentes de trabalho no terreno. Não substituem uma auditoria presencial no Gemba nem uma análise financeira detalhada.'}
            </span>
          </div>
          <a
            href={CALENDAR_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
          >
            <Calendar className="w-4 h-4" />
            <span>
              {isFr ? 'Contacter via l’Agenda Direct' : 'Contactar via Calendário Direto'}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
