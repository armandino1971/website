import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  Check,
  Copy,
  HelpCircle,
  Printer,
  RotateCcw,
  X,
} from 'lucide-react';
import { Language } from '../types';
import { CALENDAR_CONTACT_URL, CONTACT_EMAIL, WHATSAPP_NUMBER } from '../data/homeData';
import { useModalA11y } from '../utils/useModalA11y';
import { ToolHeroBanner } from './ToolHeroBanner';
import {
  DiagnosticExportData,
  copyDiagnosticSummary,
  exportDiagnosticPdf,
} from '../utils/diagnosticExport';

type PresetKey = 'pme' | 'metal' | 'agro';
type DemandMode = 'sold' | 'cost';

interface SimState {
  lines: number;
  hoursWeek: number;
  weeksYear: number;
  trsCurrent: number;
  trsTarget: number;
  hourlyCost: number;
  marginHour: number;
  demandMode: DemandMode;
  revenue: number;
  cogsPct: number;
  inventory: number;
  stockRedPct: number;
  carryingPct: number;
}

interface CashTrsSimulatorProps {
  lang: Language;
  onTransferToDiagnostic: (summaryLine: string) => void;
}

const STORAGE_KEY_SIM = 'opex_lean_cash_trs_simulator_v1';

const PRESETS: Record<PresetKey, SimState> = {
  pme: {
    lines: 3,
    hoursWeek: 80,
    weeksYear: 47,
    trsCurrent: 58,
    trsTarget: 73,
    hourlyCost: 145,
    marginHour: 220,
    demandMode: 'sold',
    revenue: 12000000,
    cogsPct: 62,
    inventory: 1850000,
    stockRedPct: 25,
    carryingPct: 12,
  },
  metal: {
    lines: 4,
    hoursWeek: 112,
    weeksYear: 48,
    trsCurrent: 52,
    trsTarget: 68,
    hourlyCost: 185,
    marginHour: 290,
    demandMode: 'sold',
    revenue: 24000000,
    cogsPct: 65,
    inventory: 4400000,
    stockRedPct: 28,
    carryingPct: 14,
  },
  agro: {
    lines: 5,
    hoursWeek: 120,
    weeksYear: 50,
    trsCurrent: 64,
    trsTarget: 78,
    hourlyCost: 165,
    marginHour: 260,
    demandMode: 'sold',
    revenue: 32000000,
    cogsPct: 68,
    inventory: 3100000,
    stockRedPct: 22,
    carryingPct: 15,
  },
};

function formatEuro(val: number): string {
  const rounded = Math.round(Number(val) || 0);
  return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} €`;
}

function formatInt(val: number): string {
  const rounded = Math.round(Number(val) || 0);
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function HelpTip({
  label,
  text,
}: {
  label: string;
  text: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={label}
        aria-expanded={open}
        className="w-4 h-4 rounded-full bg-opex-dark hover:bg-opex-orange focus-visible:bg-opex-orange text-white inline-flex items-center justify-center transition-colors cursor-pointer"
      >
        <HelpCircle className="w-3 h-3" aria-hidden="true" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 max-w-[80vw] rounded-lg bg-opex-dark text-white border border-slate-700 p-3 text-[11px] leading-relaxed font-sans font-normal shadow-xl z-30 pointer-events-none"
        >
          {text}
        </span>
      )}
    </span>
  );
}

export function CashTrsSimulator({
  lang,
  onTransferToDiagnostic,
}: CashTrsSimulatorProps) {
  const isFr = lang === 'fr';
  const yearUnit = isFr ? 'an' : 'ano';
  const dayUnit = isFr ? 'j' : 'd';

  const [activePreset, setActivePreset] = useState<PresetKey | null>('pme');
  const [simState, setSimState] = useState<SimState>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_SIM) || 'null');
      if (saved && typeof saved === 'object') {
        return { ...PRESETS.pme, ...saved };
      }
    } catch {
      // ignore storage errors
    }
    return { ...PRESETS.pme };
  });

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [debriefOpen, setDebriefOpen] = useState(false);
  const [modalCompany, setModalCompany] = useState('');
  const [modalContact, setModalContact] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useModalA11y(debriefOpen, modalRef, () => setDebriefOpen(false));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SIM, JSON.stringify(simState));
    } catch {
      // ignore storage errors
    }
  }, [simState]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3000);
  };

  const updateNumericField = (
    key: Exclude<keyof SimState, 'demandMode'>,
    rawValue: string,
    fromRange: boolean
  ) => {
    const parsed = parseFloat(rawValue);
    if (Number.isNaN(parsed)) return;
    const clamped = Math.max(0, parsed);
    setActivePreset(null);

    setSimState((prev) => {
      const next = { ...prev, [key]: clamped };
      if (fromRange) {
        if (key === 'trsCurrent' && next.trsTarget <= clamped) {
          next.trsTarget = Math.min(98, clamped + 5);
        }
        if (key === 'trsTarget' && clamped < next.trsCurrent) {
          next.trsTarget = next.trsCurrent;
        }
      }
      return next;
    });
  };

  const handleApplyPreset = (presetKey: PresetKey) => {
    setActivePreset(presetKey);
    setSimState({ ...PRESETS[presetKey] });
    const presetLabels: Record<PresetKey, string> = isFr
      ? {
          pme: 'PME Industrielle Type',
          metal: 'Métallurgie / Industrie Lourde',
          agro: 'Agroalimentaire / FMCG',
        }
      : {
          pme: 'PME Industrial Típica',
          metal: 'Metalomecânica / Pesada',
          agro: 'Agroalimentar / FMCG',
        };
    showToast(
      `${isFr ? 'Scénario appliqué :' : 'Cenário aplicado:'} ${presetLabels[presetKey]}`
    );
  };

  const metrics = useMemo(() => {
    const lines = Math.max(1, Number(simState.lines) || 1);
    const hoursWeek = Math.max(1, Number(simState.hoursWeek) || 1);
    const weeksYear = Math.max(1, Number(simState.weeksYear) || 1);
    const trsCurrent = Math.min(99, Math.max(1, Number(simState.trsCurrent) || 1));
    const trsTarget = Math.min(
      100,
      Math.max(trsCurrent, Number(simState.trsTarget) || trsCurrent)
    );
    const hourlyCost = Math.max(0, Number(simState.hourlyCost) || 0);
    const marginHour = Math.max(0, Number(simState.marginHour) || 0);

    const totalOpeningHours = lines * hoursWeek * weeksYear;
    const trsGainPts = Number((trsTarget - trsCurrent).toFixed(1));
    const hoursGained = totalOpeningHours * (trsGainPts / 100);
    const relativeCapIncreasePct = (trsGainPts / trsCurrent) * 100;
    const shiftEquivalent = hoursGained / (lines * 40 * weeksYear);

    const costAvoidedAnnual = hoursGained * hourlyCost;
    const marginSoldAnnual = hoursGained * marginHour;
    const trsEbitdaGain =
      simState.demandMode === 'sold' ? marginSoldAnnual : costAvoidedAnnual;

    const revenue = Math.max(1000, Number(simState.revenue) || 1000);
    const cogsPct = Math.min(99, Math.max(1, Number(simState.cogsPct) || 50));
    const inventory = Math.max(0, Number(simState.inventory) || 0);
    const stockRedPct = Math.min(80, Math.max(0, Number(simState.stockRedPct) || 0));
    const carryingPct = Math.min(50, Math.max(0, Number(simState.carryingPct) || 0));

    const cogsAnnual = revenue * (cogsPct / 100);
    const dioCurrent = cogsAnnual > 0 ? (inventory / cogsAnnual) * 365 : 0;
    const targetInventory = inventory * (1 - stockRedPct / 100);
    const dioTarget = cogsAnnual > 0 ? (targetInventory / cogsAnnual) * 365 : 0;
    const dioSavedDays = Math.max(0, dioCurrent - dioTarget);

    const cashFreed = inventory - targetInventory;
    const carryingSavedAnnual = cashFreed * (carryingPct / 100);
    const cashPctRevenue = (cashFreed / revenue) * 100;

    const totalRecurringEbitda = trsEbitdaGain + carryingSavedAnnual;
    const totalYear1Impact = cashFreed + totalRecurringEbitda;

    return {
      lines,
      hoursWeek,
      weeksYear,
      trsCurrent,
      trsTarget,
      hourlyCost,
      marginHour,
      totalOpeningHours,
      trsGainPts,
      hoursGained,
      relativeCapIncreasePct,
      shiftEquivalent,
      costAvoidedAnnual,
      trsEbitdaGain,
      revenue,
      cogsPct,
      cogsAnnual,
      inventory,
      targetInventory,
      stockRedPct,
      carryingPct,
      dioCurrent,
      dioTarget,
      dioSavedDays,
      cashFreed,
      carryingSavedAnnual,
      cashPctRevenue,
      totalRecurringEbitda,
      totalYear1Impact,
    };
  }, [simState]);

  const buildExecutiveText = (company = '', contact = '') => {
    const headerInfo = [
      company ? `${isFr ? 'Entreprise' : 'Empresa'}: ${company}` : '',
      contact ? `${isFr ? 'Contact' : 'Contacto'}: ${contact}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    if (isFr) {
      return `SIMULATION OPEX LEAN — IMPACT FINANCIER : CASH & TRS (OEE)
Source : opex-lean.eu | ${CONTACT_EMAIL}
${headerInfo ? `${headerInfo}\n` : ''}
1. SYNTHÈSE EXÉCUTIVE (COMPTE DE RÉSULTAT VS. TRÉSORERIE) :
- Impact Compte de Résultat (EBITDA Récurrent) : +${formatEuro(metrics.totalRecurringEbitda)}/an
  (Gain TRS : +${formatEuro(metrics.trsEbitdaGain)}/an + Économie Possession Stock : +${formatEuro(metrics.carryingSavedAnnual)}/an)
- Impact Trésorerie (Cash Libéré BFR One-Shot) : +${formatEuro(metrics.cashFreed)}

2. MODULE A — CAPACITÉ & MARGE CACHÉE SUR LE TRS (OEE) :
- Périmètre : ${metrics.lines} lignes × ${metrics.hoursWeek}h/sem × ${metrics.weeksYear} sem/an (${formatInt(metrics.totalOpeningHours)} h/an)
- Évolution TRS : ${metrics.trsCurrent}% → ${metrics.trsTarget}% (+${metrics.trsGainPts} pts)
- Heures Productives Gagnées : +${formatInt(metrics.hoursGained)} h/an (+${metrics.relativeCapIncreasePct.toFixed(1)}% capacité)
- Économie de Coûts Opérationnels : ${formatEuro(metrics.costAvoidedAnnual)}/an
- Gain Annuel TRS intégré à l’EBITDA : ${formatEuro(metrics.trsEbitdaGain)}/an

3. MODULE B — CASH LIBÉRABLE SUR STOCKS (DIO / BFR) :
- Chiffre d’Affaires Annuel : ${formatEuro(metrics.revenue)} | COGS : ${metrics.cogsPct}% (${formatEuro(metrics.cogsAnnual)}/an)
- Stock Actuel → Cible (-${metrics.stockRedPct}%) : ${formatEuro(metrics.inventory)} → ${formatEuro(metrics.targetInventory)}
- Couverture DIO : ${Math.round(metrics.dioCurrent)} jours → ${Math.round(metrics.dioTarget)} jours (-${Math.round(metrics.dioSavedDays)} jours)
- Cash Libéré Immédiat (One-Shot BFR) : ${formatEuro(metrics.cashFreed)}
- Économie Annuelle Possession Stock (${metrics.carryingPct}%) : ${formatEuro(metrics.carryingSavedAnnual)}/an`;
    }

    return `SIMULAÇÃO OPEX LEAN — IMPACTO FINANCEIRO: CASH & TRS (OEE)
Fonte: opex-lean.eu | ${CONTACT_EMAIL}
${headerInfo ? `${headerInfo}\n` : ''}
1. SÍNTESE EXECUTIVA (CONTA DE EXPLORAÇÃO VS. TESOURARIA):
- Impacto Conta de Exploração (EBITDA Recorrente): +${formatEuro(metrics.totalRecurringEbitda)}/ano
  (Ganho TRS: +${formatEuro(metrics.trsEbitdaGain)}/ano + Poupança Posse Stock: +${formatEuro(metrics.carryingSavedAnnual)}/ano)
- Impacto Tesouraria (Cash Libertado BFR One-Shot): +${formatEuro(metrics.cashFreed)}

2. MÓDULO A — CAPACIDADE & MARGEM OCULTA NO TRS (OEE):
- Perímetro: ${metrics.lines} linhas × ${metrics.hoursWeek}h/sem × ${metrics.weeksYear} sem/ano (${formatInt(metrics.totalOpeningHours)} h/ano)
- Evolução TRS: ${metrics.trsCurrent}% → ${metrics.trsTarget}% (+${metrics.trsGainPts} pts)
- Horas Produtivas Ganhas: +${formatInt(metrics.hoursGained)} h/ano (+${metrics.relativeCapIncreasePct.toFixed(1)}% capacidade)
- Economia de Custos Operacionais: ${formatEuro(metrics.costAvoidedAnnual)}/ano
- Ganho Anual TRS considerado no EBITDA: ${formatEuro(metrics.trsEbitdaGain)}/ano

3. MÓDULO B — CASH LIBERTÁVEL SOBRE STOCKS (DIO / BFR):
- Faturação Anual: ${formatEuro(metrics.revenue)} | CMV (COGS): ${metrics.cogsPct}% (${formatEuro(metrics.cogsAnnual)}/ano)
- Stock Atual → Alvo (-${metrics.stockRedPct}%): ${formatEuro(metrics.inventory)} → ${formatEuro(metrics.targetInventory)}
- Cobertura DIO: ${Math.round(metrics.dioCurrent)} dias → ${Math.round(metrics.dioTarget)} dias (-${Math.round(metrics.dioSavedDays)} dias)
- Cash Libertado Imediato (One-Shot BFR): ${formatEuro(metrics.cashFreed)}
- Poupança Anual Custos de Posse (${metrics.carryingPct}%): ${formatEuro(metrics.carryingSavedAnnual)}/ano`;
  };

  const getSimulatorExportData = (): DiagnosticExportData => {
    const company = modalCompany.trim();
    const contact = modalContact.trim();
    const prefixInfo = [company, contact].filter(Boolean).join(' · ');

    return {
      title: isFr
        ? 'Simulateur Impact Financier : Cash & TRS (OEE)'
        : 'Simulador Impacto Financeiro: Cash & TRS (OEE)',
      subtitle:
        (prefixInfo ? `${prefixInfo} — ` : '') +
        (isFr
          ? "Synthese Executive & Plan d'Action Terrain"
          : 'Sintese Executiva & Plano de Acao Terreno'),
      globalScore: {
        value: `+${formatEuro(metrics.totalYear1Impact)}`,
        label: isFr
          ? 'IMPACT FINANCIER TOTAL (ANNÉE 1 : CASH + EBITDA)'
          : 'IMPACTO FINANCEIRO TOTAL (ANO 1: CASH + EBITDA)',
        interpretation: isFr
          ? `EBITDA +${formatEuro(metrics.totalRecurringEbitda)}/an | Cash BFR +${formatEuro(metrics.cashFreed)}`
          : `EBITDA +${formatEuro(metrics.totalRecurringEbitda)}/ano | Cash BFR +${formatEuro(metrics.cashFreed)}`,
      },
      summaryText: isFr
        ? `Simulation sur ${metrics.lines} lignes (${formatInt(metrics.totalOpeningHours)} h/an) avec progression TRS de ${metrics.trsCurrent}% à ${metrics.trsTarget}% (+${formatInt(metrics.hoursGained)} h productives) et réduction des stocks de ${metrics.stockRedPct}% (${Math.round(metrics.dioCurrent)}j → ${Math.round(metrics.dioTarget)}j DIO).`
        : `Simulação em ${metrics.lines} linhas (${formatInt(metrics.totalOpeningHours)} h/ano) com evolução TRS de ${metrics.trsCurrent}% para ${metrics.trsTarget}% (+${formatInt(metrics.hoursGained)} h produtivas) e redução de stock de ${metrics.stockRedPct}% (${Math.round(metrics.dioCurrent)}d → ${Math.round(metrics.dioTarget)}d DIO).`,
      metrics: [
        {
          label: isFr ? 'Impact EBITDA Récurrent (/an)' : 'Impacto EBITDA Recorrente (/ano)',
          value: `+${formatEuro(metrics.totalRecurringEbitda)}`,
          percentage: Math.min(
            100,
            Math.max(15, (metrics.totalRecurringEbitda / Math.max(1, metrics.totalYear1Impact)) * 100)
          ),
        },
        {
          label: isFr ? 'Cash Libéré BFR (One-Shot)' : 'Cash Libertado BFR (One-Shot)',
          value: `+${formatEuro(metrics.cashFreed)}`,
          percentage: Math.min(
            100,
            Math.max(15, (metrics.cashFreed / Math.max(1, metrics.totalYear1Impact)) * 100)
          ),
        },
        {
          label: isFr
            ? `Progression TRS (${metrics.trsCurrent}% → ${metrics.trsTarget}%)`
            : `Evolução TRS (${metrics.trsCurrent}% → ${metrics.trsTarget}%)`,
          value: `+${metrics.trsGainPts} pts (${metrics.trsTarget}%)`,
          percentage: metrics.trsTarget,
        },
        {
          label: isFr ? 'Heures Productives Libérées' : 'Horas Produtivas Libertadas',
          value: `+${formatInt(metrics.hoursGained)} ${isFr ? 'h/an' : 'h/ano'}`,
          percentage: Math.min(100, Math.max(15, metrics.relativeCapIncreasePct * 2)),
        },
        {
          label: isFr ? `Réduction Stock (-${metrics.stockRedPct}%)` : `Redução de Stock (-${metrics.stockRedPct}%)`,
          value: `${Math.round(metrics.dioCurrent)} → ${Math.round(metrics.dioTarget)} ${isFr ? 'j DIO' : 'd DIO'}`,
          percentage: Math.min(100, Math.max(10, metrics.stockRedPct * 1.5)),
        },
        {
          label: isFr ? 'Économie Possession Stock (/an)' : 'Poupança Posse Stock (/ano)',
          value: `+${formatEuro(metrics.carryingSavedAnnual)}`,
          percentage: Math.min(
            100,
            Math.max(10, (metrics.carryingSavedAnnual / Math.max(1, metrics.totalRecurringEbitda)) * 100)
          ),
        },
      ],
      recommendations: roadmapCards.flatMap((c) =>
        c.bullets.map((b) => `[${c.horizon}] ${c.title} — ${b}`)
      ),
      lang: isFr ? 'fr-FR' : 'pt-PT',
      fileNamePrefix: 'Simulateur-Cash-TRS',
    };
  };

  const handleCopySummary = async () => {
    const ok = await copyDiagnosticSummary(getSimulatorExportData());
    if (ok) {
      setIsCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setIsCopied(false), 2500);
      showToast(isFr ? '✓ Résumé copié !' : '✓ Resumo copiado!');
    } else {
      showToast(
        isFr
          ? 'Impossible de copier automatiquement. Utilisez le bouton Débriefing.'
          : 'Não foi possível copiar automaticamente. Utilize o botão de Debriefing.'
      );
    }
  };

  const handlePrint = () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    const data = getSimulatorExportData();
    window.setTimeout(() => {
      exportDiagnosticPdf(data);
      window.setTimeout(() => {
        setIsExportingPdf(false);
      }, 600);
    }, 60);
  };

  const handleTransferToSiteForm = () => {
    const line = isFr
      ? `[Simulation Cash & TRS : EBITDA +${formatEuro(metrics.totalRecurringEbitda)}/an | Cash BFR +${formatEuro(metrics.cashFreed)} | TRS ${metrics.trsCurrent}%→${metrics.trsTarget}% | DIO ${Math.round(metrics.dioCurrent)}j→${Math.round(metrics.dioTarget)}j]`
      : `[Simulação Cash & TRS: EBITDA +${formatEuro(metrics.totalRecurringEbitda)}/ano | Cash BFR +${formatEuro(metrics.cashFreed)} | TRS ${metrics.trsCurrent}%→${metrics.trsTarget}% | DIO ${Math.round(metrics.dioCurrent)}d→${Math.round(metrics.dioTarget)}d]`;
    setDebriefOpen(false);
    onTransferToDiagnostic(line);
  };

  // Dynamic 90-Day Gemba-First Action Roadmap
  const isLowTrs = metrics.trsCurrent < 60;
  const isHighDio = metrics.dioCurrent > 60;

  const profileTag = (() => {
    if (isLowTrs && isHighDio) {
      return isFr
        ? `Profil Double : TRS Faible (${metrics.trsCurrent}%) · Stock Élevé (${Math.round(metrics.dioCurrent)}j DIO)`
        : `Perfil Duplo: TRS Baixo (${metrics.trsCurrent}%) · Stock Elevado (${Math.round(metrics.dioCurrent)}d DIO)`;
    }
    if (isLowTrs) {
      return isFr
        ? `Priorité TRS (${metrics.trsCurrent}% → ${metrics.trsTarget}%)`
        : `Prioridade TRS (${metrics.trsCurrent}% → ${metrics.trsTarget}%)`;
    }
    if (isHighDio) {
      return isFr
        ? `Prioridade Cash / DIO (${Math.round(metrics.dioCurrent)}j → ${Math.round(metrics.dioTarget)}j)`
        : `Prioridade Cash / DIO (${Math.round(metrics.dioCurrent)}d → ${Math.round(metrics.dioTarget)}d)`;
    }
    return isFr
      ? `Optimisation Fine (+${metrics.trsGainPts} pts TRS · -${metrics.stockRedPct}% Stock)`
      : `Otimização Fina (+${metrics.trsGainPts} pts TRS · -${metrics.stockRedPct}% Stock)`;
  })();

  const roadmapCards = [
    {
      horizon: isFr
        ? 'Jours 01 – 30 · Stabilisation & Visibilité'
        : 'Dias 01 – 30 · Estabilização & Visibilidade',
      title: isLowTrs
        ? isFr
          ? 'Rituels AIC Quotidiens & Attaque du Top 3 Pertes TRS'
          : 'Rituais AIC Diários & Ataque às Top 3 Perdas TRS'
        : isFr
          ? 'Management Visuel SQCDP & Pilotage des Goulots'
          : 'Gestão Visual SQCDP & Segregação de Gargalos',
      bullets: isLowTrs
        ? [
            isFr
              ? `Déployer le suivi heure par heure sur les ${metrics.lines} lignes goulots pour rendre visibles micro-arrêts et pannes.`
              : `Instalar acompanhamento hora-a-hora nas ${metrics.lines} linhas gargalo para tornar visíveis micro-paragens e avarias.`,
            isFr
              ? 'Lancer Nettoyage-Inspection (TPM Autonome Étape 1) et éliminer les causes immédiates d’arrêt non planifié.'
              : 'Lançar Limpeza-Inspeção (TPM Autónoma Passo 1) e eliminar causas imediatas de paragem não planeada.',
          ]
        : [
            isFr
              ? `Standardiser les rituels Top 5 / Top 15 devant les tableaux des ${metrics.lines} lignes pour tenir la cadence.`
              : `Padronizar rituais Top 5 / Top 15 junto aos quadros das ${metrics.lines} linhas para proteger a cadência nominal.`,
            isFr
              ? 'Auditer les dérives de cadence et qualité à la source pour capter les premiers points de TRS.'
              : 'Auditar os desvios de velocidade e qualidade na fonte para captar rapidamente os primeiros pontos de TRS.',
          ],
    },
    {
      horizon: isFr
        ? 'Jours 31 – 60 · Flux Tiré & SMED'
        : 'Dias 31 – 60 · Fluxo Puxado & SMED',
      title: isHighDio
        ? isFr
          ? 'VSM, Kanban & Purge des Stocks Dormants (DIO)'
          : 'VSM, Kanban & Purga de Stocks Obsoletos (DIO)'
        : isFr
          ? 'SMED sur Changements de Série & Supermarchés'
          : 'SMED nos Setups & Dimensionamento de Supermercados',
      bullets: isHighDio
        ? [
            isFr
              ? `Attaquer les ${Math.round(metrics.dioCurrent)} jours de stock : cartographier le VSM, segmenter ABC/XYZ et purger les dormants.`
              : `Atacar os ${Math.round(metrics.dioCurrent)} dias de stock: mapear o VSM, segregar referências ABC/XYZ e purgar mono-lotes parados.`,
            isFr
              ? `Réduire les tailles de lots via SMED (-40 % temps réglage) pour libérer les premiers ${formatEuro(metrics.cashFreed * 0.5)} de cash.`
              : `Reduzir lotes mínimos via SMED (-40% tempo setup) para libertar os primeiros ${formatEuro(metrics.cashFreed * 0.5)} de cash.`,
          ]
        : [
            isFr
              ? 'Mener des chantiers SMED sur les changements de série critiques pour convertir le réglage en heures utiles.'
              : 'Executar chantiers SMED nas mudanças de série críticas para converter tempo de setup em horas produtivas.',
            isFr
              ? `Recalibrer paramètres MRP/Kanban (points de commande et stocks sécurité) vers ${Math.round(metrics.dioTarget)} jours DIO.`
              : `Ajustar parâmetros MRP/Kanban (pontos de encomenda e stocks de segurança) rumo aos ${Math.round(metrics.dioTarget)} dias DIO.`,
          ],
    },
    {
      horizon: isFr
        ? 'Jours 61 – 90 · Lissage & Consolidation ROI'
        : 'Dias 61 – 90 · Nivelamento & Consolidação ROI',
      title: isFr
        ? 'Lissage Heijunka, S&OP & Pérennisation Financière'
        : 'Nivelamento Heijunka, S&OP & Sustento Financeiro',
      bullets: [
        isFr
          ? `Instaurer un ordonnancement lissé (Heijunka) synchronisé avec la demande pour ancrer le TRS à ${metrics.trsTarget}% et les stocks à ${formatEuro(metrics.targetInventory)}.`
          : `Instaurar planeamento nivelado (Heijunka) sincronizado com a procura real para estabilizar o TRS em ${metrics.trsTarget}% e stocks em ${formatEuro(metrics.targetInventory)}.`,
        isFr
          ? `Valider en revue mensuelle Contrôle de Gestion + Opérations la capture effective des ${formatEuro(metrics.totalYear1Impact)} sur l’Année 1.`
          : `Validar em comité mensal Controlo de Gestão + Operações a captura efetiva dos ${formatEuro(metrics.totalYear1Impact)} no Ano 1.`,
      ],
    },
  ];

  // SVG Math (Module A)
  const trsSvgTotalW = 500;
  const trsSvgX0 = 10;
  const trsSvgBarY = 34;
  const trsSvgBarH = 38;
  const wUseful = (metrics.trsCurrent / 100) * trsSvgTotalW;
  const wGain = (metrics.trsGainPts / 100) * trsSvgTotalW;
  const wResidual = Math.max(0, trsSvgTotalW - wUseful - wGain);
  const usefulHours = Math.round(metrics.totalOpeningHours * (metrics.trsCurrent / 100));
  const gainHours = Math.round(metrics.hoursGained);
  const residualHours = Math.max(
    0,
    Math.round(metrics.totalOpeningHours - usefulHours - gainHours)
  );
  const residualPct = Math.max(0, 100 - metrics.trsTarget);

  // SVG Math (Module B)
  const stockSvgMaxBarW = 340;
  const stockSvgXStart = 125;
  const targetRatio = metrics.inventory > 0 ? metrics.targetInventory / metrics.inventory : 0;
  const wTarget = targetRatio * stockSvgMaxBarW;
  const wFreed = Math.max(0, stockSvgMaxBarW - wTarget);

  const unitRate = simState.demandMode === 'sold' ? metrics.marginHour : metrics.hourlyCost;
  const rateLabel =
    simState.demandMode === 'sold'
      ? isFr
        ? 'Marge Variable'
        : 'Margem Contribuição'
      : isFr
        ? 'Coût Horaire'
        : 'Custo Horário';

  const summaryText = buildExecutiveText(modalCompany.trim(), modalContact.trim());
  const mailtoSubject = encodeURIComponent(
    isFr
      ? `Débriefing Gemba OpEx Lean — Simulation Cash (${formatEuro(metrics.cashFreed)}) & TRS (+${metrics.trsGainPts} pts)`
      : `Debriefing Gemba OpEx Lean — Simulação Cash (${formatEuro(metrics.cashFreed)}) & TRS (+${metrics.trsGainPts} pts)`
  );
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${mailtoSubject}&body=${encodeURIComponent(summaryText)}`;

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;

  return (
    <section
      id="simulador"
      className="py-16 lg:py-24 bg-opex-bg border-b border-slate-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Executive Print-Only Letterhead */}
        <div className="hidden print:flex items-center justify-between border-b border-slate-300 pb-4 mb-6">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-opex-dark">
              OPEX LEAN · ARMANDINO SEIXAS
            </p>
            <p className="font-display font-extrabold text-xl text-opex-dark">
              {isFr
                ? 'Simulateur d’Impact Financier : Cash & TRS (OEE)'
                : 'Simulador de Impacto Financeiro: Cash & TRS (OEE)'}
            </p>
          </div>
          <div className="text-right font-mono text-xs text-slate-600">
            <p>https://opex-lean.eu</p>
            <p>{new Date().toISOString().slice(0, 10)}</p>
          </div>
        </div>

        {/* 1. EXECUTIVE HERO BANNER + PRESET BAR */}
        <ToolHeroBanner
          asHeading="h2"
          badge={
            isFr
              ? 'FINANCE OPÉRATIONNELLE · ROI GEMBA-FIRST'
              : 'FINANÇAS OPERACIONAIS · ROI GEMBA-FIRST'
          }
          title={
            isFr
              ? 'SIMULATEUR D’IMPACT FINANCIER : CASH & TRS (OEE)'
              : 'SIMULADOR DE IMPACTO FINANCEIRO: CASH & TRS (OEE)'
          }
          description={
            isFr
              ? 'Chiffrez en temps réel le potentiel financier caché dans vos opérations : marge et capacité libérées par le gain de TRS (OEE) et trésorerie immédiate débloquée par la baisse des stocks (DIO / BFR).'
              : 'Quantifique em tempo real o potencial financeiro escondido na sua operação: margem e capacidade libertadas pelo ganho de TRS (OEE) e tesouraria imediata desbloqueada pela redução de stocks (DIO / BFR).'
          }
          rightSlot={
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:min-w-[460px]">
              <div className="p-4 sm:p-5 rounded-xl bg-opex-dark-elevated border border-slate-700">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-300">
                  {isFr
                    ? '1. COMPTE DE RÉSULTAT (EBITDA / AN)'
                    : '1. CONTA DE EXPLORAÇÃO (EBITDA / ANO)'}
                </p>
                <p className="font-mono font-bold text-2xl sm:text-3xl text-white mt-1.5 tabular-nums">
                  {formatEuro(metrics.totalRecurringEbitda)}/{yearUnit}
                </p>
                <p className="text-[11px] font-mono text-opex-orange-glow mt-1">
                  {simState.demandMode === 'sold'
                    ? isFr
                      ? 'Gain TRS + Possession Stock'
                      : 'Ganho TRS + Poupança Posse Stock'
                    : isFr
                      ? 'Coûts Évités + Possession Stock'
                      : 'Custos Evitados + Poupança Stock'}
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-opex-dark-elevated border border-opex-orange/70">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-300">
                  {isFr
                    ? '2. TRÉSORERIE (CASH BFR ONE-SHOT)'
                    : '2. TESOURARIA (CASH BFR ONE-SHOT)'}
                </p>
                <p className="font-mono font-bold text-2xl sm:text-3xl text-opex-orange-glow mt-1.5 tabular-nums">
                  {formatEuro(metrics.cashFreed)}
                </p>
                <p className="text-[11px] font-mono text-slate-300 mt-1">
                  {isFr
                    ? 'Cash libéré des stocks (90–180j)'
                    : 'Caixa libertada dos stocks (90–180d)'}
                </p>
              </div>
            </div>
          }
          bottomSlot={
            <div className="px-5 py-3.5 bg-white flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 no-print">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-opex-dark mr-1">
                  {isFr ? 'Scénario sectoriel :' : 'Cenário setorial:'}
                </span>
                {(
                  [
                    {
                      key: 'pme',
                      label: isFr ? 'PME Industrielle Type' : 'PME Industrial Típica',
                    },
                    {
                      key: 'metal',
                      label: isFr ? 'Métallurgie / Lourde' : 'Metalomecânica / Pesada',
                    },
                    {
                      key: 'agro',
                      label: isFr ? 'Agroalimentaire / FMCG' : 'Agroalimentar / FMCG',
                    },
                  ] as const
                ).map((preset) => {
                  const isActive = activePreset === preset.key;
                  return (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => handleApplyPreset(preset.key)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-opex-orange text-white'
                          : 'bg-opex-bg hover:bg-slate-200 text-opex-dark border border-slate-200'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleApplyPreset('pme')}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-600 hover:text-opex-orange transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isFr ? 'Réinitialiser valeurs' : 'Repor valores padrão'}</span>
              </button>
            </div>
          }
        />

        {/* 2. TWO SYNCHRONIZED MODULES (MODULE A + MODULE B) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* MODULE A: TRS / OEE */}
          <article className="xl:col-span-6 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="bg-opex-dark text-white p-5 sm:p-6 border-b-2 border-opex-orange flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-opex-orange-glow">
                  {isFr
                    ? 'MODULE A · RENDEMENT SYNTHÉTIQUE DES ÉQUIPEMENTS'
                    : 'MÓDULO A · EFICIÊNCIA GLOBAL DE EQUIPAMENTOS'}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-white mt-0.5">
                  {isFr
                    ? 'Capacité & Marge Cachée sur le TRS (OEE)'
                    : 'Capacidade & Margem Oculta no TRS (OEE)'}
                </h3>
              </div>
              <span className="shrink-0 font-mono text-sm font-bold text-opex-orange-glow tabular-nums">
                +{metrics.trsGainPts} pts TRS
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {/* Module A Sliders */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="sim-lines"
                        className="text-[11px] font-mono font-bold text-opex-dark"
                      >
                        {isFr ? 'Lignes / Goulots' : 'Linhas / Gargalos'}
                      </label>
                      <span className="text-[10px] font-mono text-slate-500">un.</span>
                    </div>
                    <input
                      id="sim-lines"
                      type="number"
                      min={1}
                      max={50}
                      step={1}
                      value={simState.lines}
                      onChange={(e) => updateNumericField('lines', e.target.value, false)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'Lignes ou goulots' : 'Linhas ou gargalos'}
                      min={1}
                      max={20}
                      step={1}
                      value={Math.min(Math.max(simState.lines, 1), 20)}
                      onChange={(e) => updateNumericField('lines', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="sim-hoursWeek"
                        className="text-[11px] font-mono font-bold text-opex-dark"
                      >
                        {isFr ? 'Heures / Semaine' : 'Horas / Semana'}
                      </label>
                      <span className="text-[10px] font-mono text-slate-500">h/sem</span>
                    </div>
                    <input
                      id="sim-hoursWeek"
                      type="number"
                      min={20}
                      max={168}
                      step={1}
                      value={simState.hoursWeek}
                      onChange={(e) => updateNumericField('hoursWeek', e.target.value, false)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'Heures par semaine' : 'Horas por semana'}
                      min={35}
                      max={168}
                      step={1}
                      value={Math.min(Math.max(simState.hoursWeek, 35), 168)}
                      onChange={(e) => updateNumericField('hoursWeek', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="sim-weeksYear"
                        className="text-[11px] font-mono font-bold text-opex-dark"
                      >
                        {isFr ? 'Semaines / An' : 'Semanas / Ano'}
                      </label>
                      <span className="text-[10px] font-mono text-slate-500">
                        {isFr ? 'sem/an' : 'sem/ano'}
                      </span>
                    </div>
                    <input
                      id="sim-weeksYear"
                      type="number"
                      min={30}
                      max={52}
                      step={1}
                      value={simState.weeksYear}
                      onChange={(e) => updateNumericField('weeksYear', e.target.value, false)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'Semaines par an' : 'Semanas por ano'}
                      min={40}
                      max={52}
                      step={1}
                      value={Math.min(Math.max(simState.weeksYear, 40), 52)}
                      onChange={(e) => updateNumericField('weeksYear', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>
                </div>

                {/* TRS Current & Target */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="sim-trsCurrent"
                        className="text-xs font-mono font-bold text-opex-dark"
                      >
                        {isFr ? 'TRS / OEE Actuel (%)' : 'TRS / OEE Atual (%)'}
                      </label>
                      <span className="text-xs font-mono font-bold text-slate-600">%</span>
                    </div>
                    <input
                      id="sim-trsCurrent"
                      type="number"
                      min={15}
                      max={92}
                      step={1}
                      value={simState.trsCurrent}
                      onChange={(e) => updateNumericField('trsCurrent', e.target.value, false)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-base font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'TRS actuel' : 'TRS atual'}
                      min={20}
                      max={90}
                      step={1}
                      value={Math.min(Math.max(simState.trsCurrent, 20), 90)}
                      onChange={(e) => updateNumericField('trsCurrent', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-opex-orange-soft border border-opex-orange/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="sim-trsTarget"
                        className="text-xs font-mono font-bold text-opex-dark"
                      >
                        {isFr ? 'TRS / OEE Cible Lean (%)' : 'TRS / OEE Alvo Lean (%)'}
                      </label>
                      <span className="text-xs font-mono font-bold text-opex-orange tabular-nums">
                        +{metrics.trsGainPts} pts
                      </span>
                    </div>
                    <input
                      id="sim-trsTarget"
                      type="number"
                      min={20}
                      max={98}
                      step={1}
                      value={simState.trsTarget}
                      onChange={(e) => updateNumericField('trsTarget', e.target.value, false)}
                      className="w-full px-3 py-1.5 rounded-lg border border-opex-orange bg-white font-mono text-base font-bold text-opex-orange tabular-nums focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'TRS cible' : 'TRS alvo'}
                      min={25}
                      max={95}
                      step={1}
                      value={Math.min(Math.max(simState.trsTarget, 25), 95)}
                      onChange={(e) => updateNumericField('trsTarget', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>
                </div>

                {/* Hourly Cost & Contribution Margin */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5">
                        <label
                          htmlFor="sim-hourlyCost"
                          className="text-xs font-mono font-bold text-opex-dark"
                        >
                          {isFr ? 'Coût Horaire Ligne' : 'Custo Horário Linha'}
                        </label>
                        <HelpTip
                          label={isFr ? 'Aide Coût Horaire' : 'Ajuda Custo Horário'}
                          text={
                            isFr
                              ? 'Coût direct de fonctionnement de la ligne pendant 1 heure (opérateurs, énergie, maintenance courante, heures sup.). Ex : 3 opérateurs × 28 €/h + énergie = 145 €/h.'
                              : 'Custo direto de operar a linha durante 1 hora (operadores, energia, manutenção corrente, horas extras). Ex: 3 operadores × 28 €/h + energia = 145 €/h.'
                          }
                        />
                      </div>
                      <span className="text-xs font-mono text-slate-500">€/h</span>
                    </div>
                    <input
                      id="sim-hourlyCost"
                      type="number"
                      min={20}
                      max={2000}
                      step={5}
                      value={simState.hourlyCost}
                      onChange={(e) => updateNumericField('hourlyCost', e.target.value, false)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'Coût horaire ligne' : 'Custo horário linha'}
                      min={40}
                      max={600}
                      step={5}
                      value={Math.min(Math.max(simState.hourlyCost, 40), 600)}
                      onChange={(e) => updateNumericField('hourlyCost', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5">
                        <label
                          htmlFor="sim-marginHour"
                          className="text-xs font-mono font-bold text-opex-dark"
                        >
                          {isFr ? 'Marge / Heure Utile' : 'Margem Contrib. / Hora'}
                        </label>
                        <HelpTip
                          label={isFr ? 'Aide Marge Contrib.' : 'Ajuda Margem Contrib.'}
                          text={
                            isFr
                              ? 'Chiffre d’affaires généré en 1 heure utile moins matières premières et coûts variables. Ex : 200 pièces/h × (4,10 € vente − 3,00 € matière) = 220 €/h en EBITDA.'
                              : 'Faturação gerada em 1 hora útil menos matérias-primas e custos variáveis. Ex: 200 peças/h × (4,10 € venda − 3,00 € matéria) = 220 €/h direto no EBITDA.'
                          }
                        />
                      </div>
                      <span className="text-xs font-mono text-slate-500">€/h</span>
                    </div>
                    <input
                      id="sim-marginHour"
                      type="number"
                      min={20}
                      max={5000}
                      step={10}
                      value={simState.marginHour}
                      onChange={(e) => updateNumericField('marginHour', e.target.value, false)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'Marge sur coûts variables par heure' : 'Margem de contribuição por hora'}
                      min={50}
                      max={1000}
                      step={10}
                      value={Math.min(Math.max(simState.marginHour, 50), 1000)}
                      onChange={(e) => updateNumericField('marginHour', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>
                </div>

                {/* Demand Mode Toggle */}
                <div className="p-4 rounded-xl bg-opex-dark text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-opex-orange-glow">
                      {isFr
                        ? 'HYPOTHÈSE D’ABSORPTION PAR LE MARCHÉ'
                        : 'HIPÓTESE DE ABSORÇÃO PELO MERCADO'}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      {simState.demandMode === 'sold'
                        ? isFr
                          ? 'La demande absorbe la capacité libérée (Marge sur Coûts Variables €/h).'
                          : 'Procura absorve a capacidade extra (Margem de Contribuição €/h).'
                        : isFr
                          ? 'Demande stable : le gain évite heures sup., sous-traitance ou équipes (Coût Horaire €/h).'
                          : 'Procura estável: o ganho evita horas extras, subcontratação ou turnos (Custo Horário €/h).'}
                    </p>
                  </div>
                  <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-700 shrink-0 self-start sm:self-center">
                    <button
                      type="button"
                      onClick={() => setSimState((p) => ({ ...p, demandMode: 'sold' }))}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        simState.demandMode === 'sold'
                          ? 'bg-opex-orange text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {isFr ? 'Capacité Vendue' : 'Capacidade Vendida'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimState((p) => ({ ...p, demandMode: 'cost' }))}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        simState.demandMode === 'cost'
                          ? 'bg-opex-orange text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {isFr ? 'Économie Coûts' : 'Só Custos'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Module A KPI Outputs */}
              <div className="grid grid-cols-2 gap-3.5 pt-4 border-t border-slate-200">
                <div className="p-4 rounded-xl bg-opex-bg border border-slate-200">
                  <p className="text-[11px] font-mono uppercase text-slate-500">
                    {isFr ? 'Heures Productives Gagnées' : 'Horas Produtivas Ganhas'}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold font-mono text-opex-dark mt-1 tabular-nums">
                    {formatInt(metrics.hoursGained)} h/{yearUnit}
                  </p>
                  <p className="text-[11px] font-mono text-opex-orange font-semibold mt-0.5 tabular-nums">
                    +{metrics.relativeCapIncreasePct.toFixed(1)}%{' '}
                    {isFr
                      ? `capacité (+${metrics.shiftEquivalent.toFixed(2)} éq.)`
                      : `capacidade (+${metrics.shiftEquivalent.toFixed(2)} turno)`}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-opex-bg border border-slate-200">
                  <p className="text-[11px] font-mono uppercase text-slate-500">
                    {isFr ? 'Économie Heures Sup. / Coûts' : 'Economia Custos / H. Extras'}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold font-mono text-opex-dark mt-1 tabular-nums">
                    {formatEuro(metrics.costAvoidedAnnual)}/{yearUnit}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                    {isFr ? 'Même production en moins d’heures' : 'A mesma produção em menos horas'}
                  </p>
                </div>

                <div className="col-span-2 p-4 rounded-xl bg-opex-orange-soft border-2 border-opex-orange flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono font-bold uppercase text-opex-orange">
                      {isFr
                        ? 'GAIN ANNUEL TRS (OEE) INTÉGRÉ À L’EBITDA'
                        : 'GANHO ANUAL TRS (OEE) CONSIDERADO NO EBITDA'}
                    </p>
                    <p className="text-xs font-mono text-slate-700 mt-0.5 tabular-nums">
                      {formatInt(metrics.hoursGained)} h × {formatInt(unitRate)} €/h ({rateLabel})
                    </p>
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold font-mono text-opex-dark shrink-0 tabular-nums">
                    {formatEuro(metrics.trsEbitdaGain)}/{yearUnit}
                  </p>
                </div>
              </div>

              {/* Step-by-Step Calculation Box */}
              <div className="p-4 rounded-xl bg-opex-dark text-white border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-opex-orange-glow">
                    {isFr
                      ? 'DÉTAIL DU CALCUL EN DIRECT (ÉTAPE PAR ÉTAPE)'
                      : 'DETALHE DO CÁLCULO EM DIRETO (PASSO A PASSO)'}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">OEE / TRS</span>
                </div>
                <ol className="space-y-1.5 font-mono text-xs text-slate-200 leading-relaxed tabular-nums">
                  <li>
                    {isFr ? '1. Heures d’Ouverture : ' : '1. Horas Abertura: '}
                    {metrics.lines} × {metrics.hoursWeek}h/sem × {metrics.weeksYear} sem ={' '}
                    <strong className="text-white">
                      {formatInt(metrics.totalOpeningHours)} h/{yearUnit}
                    </strong>
                  </li>
                  <li>
                    {isFr ? '2. Heures Utiles Gagnées : ' : '2. Horas Úteis Ganhas: '}
                    {formatInt(metrics.totalOpeningHours)} h × ({metrics.trsTarget}% −{' '}
                    {metrics.trsCurrent}%) ={' '}
                    <strong className="text-opex-orange-glow">
                      +{formatInt(metrics.hoursGained)} h/{yearUnit}
                    </strong>
                  </li>
                  <li>
                    {isFr
                      ? `3. Valorisation (${rateLabel}) : `
                      : `3. Valorização (${rateLabel}): `}
                    {formatInt(metrics.hoursGained)} h × {formatInt(unitRate)} €/h ={' '}
                    <strong className="text-opex-orange-glow">
                      +{formatEuro(metrics.trsEbitdaGain)}/{yearUnit}
                    </strong>
                  </li>
                </ol>
              </div>

              {/* SVG Waterfall Breakdown */}
              <div className="p-4 rounded-xl bg-opex-bg border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase text-opex-dark">
                    {isFr
                      ? 'Décomposition du Temps d’Ouverture Total'
                      : 'Decomposição do Tempo de Abertura Total'}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-600 tabular-nums">
                    {formatInt(metrics.totalOpeningHours)} h/{isFr ? 'an au total' : 'ano totais'}
                  </span>
                </div>

                <svg
                  viewBox="0 0 520 110"
                  className="w-full h-auto"
                  role="img"
                  aria-label={
                    isFr
                      ? 'Décomposition visuelle du temps utile et des pertes TRS'
                      : 'Decomposição visual do tempo útil e perdas TRS'
                  }
                >
                  <text
                    x={trsSvgX0}
                    y="20"
                    fill="var(--opex-dark)"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    0%
                  </text>
                  <text
                    x={trsSvgX0 + wUseful}
                    y="20"
                    textAnchor="middle"
                    fill="var(--opex-dark)"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {metrics.trsCurrent}%
                  </text>
                  <text
                    x={trsSvgX0 + wUseful + wGain}
                    y="20"
                    textAnchor="middle"
                    fill="var(--opex-orange)"
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {metrics.trsTarget}%
                  </text>
                  <text
                    x={trsSvgX0 + trsSvgTotalW}
                    y="20"
                    textAnchor="end"
                    fill="var(--opex-muted)"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    100%
                  </text>

                  <rect
                    x={trsSvgX0}
                    y={trsSvgBarY}
                    width={wUseful}
                    height={trsSvgBarH}
                    rx="4"
                    fill="var(--opex-dark)"
                  />
                  {wUseful > 75 && (
                    <text
                      x={trsSvgX0 + wUseful / 2}
                      y={trsSvgBarY + 23}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {formatInt(usefulHours)}h
                    </text>
                  )}

                  <rect
                    x={trsSvgX0 + wUseful}
                    y={trsSvgBarY}
                    width={wGain}
                    height={trsSvgBarH}
                    fill="var(--opex-orange)"
                  />
                  {wGain > 48 && (
                    <text
                      x={trsSvgX0 + wUseful + wGain / 2}
                      y={trsSvgBarY + 23}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      +{formatInt(gainHours)}h
                    </text>
                  )}

                  <rect
                    x={trsSvgX0 + wUseful + wGain}
                    y={trsSvgBarY}
                    width={wResidual}
                    height={trsSvgBarH}
                    rx="4"
                    fill="var(--opex-slate-300)"
                  />
                  {wResidual > 75 && (
                    <text
                      x={trsSvgX0 + wUseful + wGain + wResidual / 2}
                      y={trsSvgBarY + 23}
                      textAnchor="middle"
                      fill="var(--opex-slate-700)"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {formatInt(residualHours)}h
                    </text>
                  )}

                  <line
                    x1={trsSvgX0 + wUseful + wGain}
                    y1={trsSvgBarY - 6}
                    x2={trsSvgX0 + wUseful + wGain}
                    y2={trsSvgBarY + trsSvgBarH + 8}
                    stroke="var(--opex-orange)"
                    strokeWidth="2"
                    strokeDasharray="3 2"
                  />
                  <text
                    x={trsSvgX0 + wUseful + wGain}
                    y={trsSvgBarY + trsSvgBarH + 22}
                    textAnchor="middle"
                    fill="var(--opex-orange)"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {isFr ? 'Cible Lean' : 'Alvo Lean'} ({metrics.trsTarget}%)
                  </text>
                </svg>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono pt-1">
                  <div className="flex items-center gap-2 text-opex-dark font-semibold">
                    <span className="w-3 h-3 rounded-xs bg-opex-dark inline-block shrink-0" />
                    <span>
                      {isFr ? `Utile Actuel : ${metrics.trsCurrent}%` : `Útil Atual: ${metrics.trsCurrent}%`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-opex-orange font-bold">
                    <span className="w-3 h-3 rounded-xs bg-opex-orange inline-block shrink-0" />
                    <span>
                      {isFr ? `Récupérable : +${metrics.trsGainPts}%` : `Recuperável: +${metrics.trsGainPts}%`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <span className="w-3 h-3 rounded-xs bg-slate-300 inline-block shrink-0" />
                    <span>
                      {isFr
                        ? `Pertes Résiduelles : ${residualPct.toFixed(0)}%`
                        : `Perdas Residuais: ${residualPct.toFixed(0)}%`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* MODULE B: INVENTORY CASH / DIO */}
          <article className="xl:col-span-6 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="bg-opex-dark text-white p-5 sm:p-6 border-b-2 border-opex-orange flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-opex-orange-glow">
                  {isFr
                    ? 'MODULE B · TRÉSORERIE & BFR (DIO)'
                    : 'MÓDULO B · TESOURARIA & FUNDO DE MANEIO (DIO)'}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-white mt-0.5">
                  {isFr
                    ? 'Cash Libérable sur Stocks (DIO)'
                    : 'Cash Libertável sobre Stocks (DIO)'}
                </h3>
              </div>
              <span className="shrink-0 font-mono text-sm font-bold text-opex-orange-glow tabular-nums">
                -{metrics.stockRedPct}% Stock
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="sim-revenue"
                        className="text-xs font-mono font-bold text-opex-dark"
                      >
                        {isFr ? 'Chiffre d’Affaires Annuel' : 'Faturação Anual (VN)'}
                      </label>
                      <span className="text-xs font-mono text-slate-500">€</span>
                    </div>
                    <input
                      id="sim-revenue"
                      type="number"
                      min={500000}
                      max={500000000}
                      step={250000}
                      value={simState.revenue}
                      onChange={(e) => updateNumericField('revenue', e.target.value, false)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'Chiffre d affaires annuel' : 'Faturação anual'}
                      min={1000000}
                      max={60000000}
                      step={500000}
                      value={Math.min(Math.max(simState.revenue, 1000000), 60000000)}
                      onChange={(e) => updateNumericField('revenue', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5">
                        <label
                          htmlFor="sim-cogsPct"
                          className="text-xs font-mono font-bold text-opex-dark"
                        >
                          {isFr ? 'Coût des Ventes (COGS)' : 'Custo Prod. / CMV (COGS)'}
                        </label>
                        <HelpTip
                          label={isFr ? 'Aide COGS' : 'Ajuda COGS'}
                          text={
                            isFr
                              ? 'COGS (Cost of Goods Sold) : coût direct des ventes (achats matières, emballages et main-d’œuvre directe). Sert à convertir le stock en jours de consommation (DIO).'
                              : 'COGS (Cost of Goods Sold): custo direto das vendas (compras de matérias-primas, embalagens e mão-de-obra direta). Converte o stock em dias de consumo (DIO).'
                          }
                        />
                      </div>
                      <span className="text-xs font-mono text-slate-500">%</span>
                    </div>
                    <input
                      id="sim-cogsPct"
                      type="number"
                      min={25}
                      max={90}
                      step={1}
                      value={simState.cogsPct}
                      onChange={(e) => updateNumericField('cogsPct', e.target.value, false)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label="COGS %"
                      min={30}
                      max={85}
                      step={1}
                      value={Math.min(Math.max(simState.cogsPct, 30), 85)}
                      onChange={(e) => updateNumericField('cogsPct', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="sim-inventory"
                        className="text-xs font-mono font-bold text-opex-dark"
                      >
                        {isFr ? 'Stocks Totaux (MP+WIP+PF)' : 'Stocks Totais (MP+WIP+PA)'}
                      </label>
                      <span className="text-xs font-mono text-slate-500">€</span>
                    </div>
                    <input
                      id="sim-inventory"
                      type="number"
                      min={50000}
                      max={100000000}
                      step={25000}
                      value={simState.inventory}
                      onChange={(e) => updateNumericField('inventory', e.target.value, false)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'Stocks totaux' : 'Stocks totais'}
                      min={100000}
                      max={12000000}
                      step={50000}
                      value={Math.min(Math.max(simState.inventory, 100000), 12000000)}
                      onChange={(e) => updateNumericField('inventory', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-opex-orange-soft border border-opex-orange/40 space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5">
                        <label
                          htmlFor="sim-stockRedPct"
                          className="text-xs font-mono font-bold text-opex-dark"
                        >
                          {isFr ? 'Réduction Cible DIO' : 'Redução Alvo DIO'}
                        </label>
                        <HelpTip
                          label={isFr ? 'Aide DIO' : 'Ajuda DIO'}
                          text={
                            isFr
                              ? 'DIO (Days Inventory Outstanding) : jours de consommation immobilisés en stock. Réduire les lots via SMED et flux tiré Kanban libère du cash immédiat.'
                              : 'DIO (Days Inventory Outstanding): dias de consumo imobilizados em stock. Reduzir lotes via SMED e fluxo puxado Kanban transforma stock parado em caixa.'
                          }
                        />
                      </div>
                      <span className="text-xs font-mono font-bold text-opex-orange tabular-nums">
                        -{metrics.stockRedPct}%
                      </span>
                    </div>
                    <input
                      id="sim-stockRedPct"
                      type="number"
                      min={5}
                      max={60}
                      step={1}
                      value={simState.stockRedPct}
                      onChange={(e) => updateNumericField('stockRedPct', e.target.value, false)}
                      className="w-full px-3 py-1.5 rounded-lg border border-opex-orange bg-white font-mono text-base font-bold text-opex-orange tabular-nums focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'Réduction cible DIO' : 'Redução alvo DIO'}
                      min={5}
                      max={50}
                      step={1}
                      value={Math.min(Math.max(simState.stockRedPct, 5), 50)}
                      onChange={(e) => updateNumericField('stockRedPct', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5">
                        <label
                          htmlFor="sim-carryingPct"
                          className="text-xs font-mono font-bold text-opex-dark"
                        >
                          {isFr ? 'Coût Possession Stock' : 'Custo Posse Stock'}
                        </label>
                        <HelpTip
                          label={isFr ? 'Aide Coût Possession' : 'Ajuda Custo Posse'}
                          text={
                            isFr
                              ? 'Coût récurrent de détention de 1 € en entrepôt (10 % à 18 %/an) : surface m², assurances, manutention, financement et obsolescence.'
                              : 'Custo recorrente de manter 1 € em armazém (10% a 18%/ano): m² ocupados, seguros, movimentação interna, juros e obsolescência.'
                          }
                        />
                      </div>
                      <span className="text-xs font-mono text-slate-500">%/{yearUnit}</span>
                    </div>
                    <input
                      id="sim-carryingPct"
                      type="number"
                      min={4}
                      max={30}
                      step={1}
                      value={simState.carryingPct}
                      onChange={(e) => updateNumericField('carryingPct', e.target.value, false)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold text-opex-dark tabular-nums focus:border-opex-orange focus:outline-none"
                    />
                    <input
                      type="range"
                      aria-label={isFr ? 'Coût de possession' : 'Custo de posse'}
                      min={5}
                      max={25}
                      step={1}
                      value={Math.min(Math.max(simState.carryingPct, 5), 25)}
                      onChange={(e) => updateNumericField('carryingPct', e.target.value, true)}
                      className="opex-slider"
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-opex-dark text-white flex flex-col justify-between">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-opex-orange-glow font-bold">
                      {isFr ? 'BASE DE CALCUL DIO (365 JOURS)' : 'BASE DE CÁLCULO DIO (365 DIAS)'}
                    </p>
                    <div className="mt-1">
                      <p className="text-xs text-slate-300">
                        {isFr ? 'COGS Annuel Estimé :' : 'CMV / COGS Anual Estimado:'}
                      </p>
                      <p className="text-base font-bold font-mono text-white mt-0.5 tabular-nums">
                        {formatEuro(metrics.cogsAnnual)}/{yearUnit}
                      </p>
                    </div>
                    <p className="text-[10px] font-mono text-slate-400 mt-1">
                      DIO = (Stock ÷ COGS) × 365
                    </p>
                  </div>
                </div>
              </div>

              {/* Module B KPI Outputs */}
              <div className="grid grid-cols-2 gap-3.5 pt-4 border-t border-slate-200">
                <div className="p-4 rounded-xl bg-opex-bg border border-slate-200">
                  <p className="text-[11px] font-mono uppercase text-slate-500">
                    {isFr ? 'Couverture de Stock (DIO)' : 'Cobertura de Stock (DIO)'}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold font-mono text-opex-dark mt-1 tabular-nums">
                    {Math.round(metrics.dioCurrent)} {dayUnit} → {Math.round(metrics.dioTarget)}{' '}
                    {dayUnit}
                  </p>
                  <p className="text-[11px] font-mono text-opex-orange font-semibold mt-0.5 tabular-nums">
                    -{Math.round(metrics.dioSavedDays)}{' '}
                    {isFr ? 'jours d’immobilisation' : 'dias de imobilização'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-opex-bg border border-slate-200">
                  <p className="text-[11px] font-mono uppercase text-slate-500">
                    {isFr ? 'Économie Possession Stock' : 'Poupança Posse Stock'}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold font-mono text-opex-dark mt-1 tabular-nums">
                    {formatEuro(metrics.carryingSavedAnnual)}/{yearUnit}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                    {isFr
                      ? 'Stockage, capital & obsolescence'
                      : 'Armazenagem, capital & obsolescência'}
                  </p>
                </div>

                <div className="col-span-2 p-4 rounded-xl bg-opex-orange-soft border-2 border-opex-orange flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono font-bold uppercase text-opex-orange">
                      {isFr
                        ? 'CASH NET LIBÉRÉ EN TRÉSORERIE (ONE-OFF)'
                        : 'CASH LÍQUIDO LIBERTADO NA TESOURARIA (ONE-OFF)'}
                    </p>
                    <p className="text-xs font-mono text-slate-700 mt-0.5 tabular-nums">
                      Stock : {formatEuro(metrics.inventory)} → {formatEuro(metrics.targetInventory)}
                    </p>
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold font-mono text-opex-dark shrink-0 tabular-nums">
                    {formatEuro(metrics.cashFreed)}
                  </p>
                </div>
              </div>

              {/* Step-by-Step Calculation Box */}
              <div className="p-4 rounded-xl bg-opex-dark text-white border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-opex-orange-glow">
                    {isFr
                      ? 'DÉTAIL DU CALCUL EN DIRECT (ÉTAPE PAR ÉTAPE)'
                      : 'DETALHE DO CÁLCULO EM DIRETO (PASSO A PASSO)'}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">BFR / DIO</span>
                </div>
                <ol className="space-y-1.5 font-mono text-xs text-slate-200 leading-relaxed tabular-nums">
                  <li>
                    {isFr ? '1. COGS Annuel : ' : '1. COGS Anual: '}
                    {formatEuro(metrics.revenue)} × {metrics.cogsPct}% ={' '}
                    <strong className="text-white">
                      {formatEuro(metrics.cogsAnnual)}/{yearUnit}
                    </strong>
                  </li>
                  <li>
                    {isFr ? '2. Couverture DIO : ' : '2. Cobertura DIO: '}
                    <strong className="text-white">
                      {Math.round(metrics.dioCurrent)}
                      {dayUnit}
                    </strong>{' '}
                    → {isFr ? 'Cible' : 'Alvo'}{' '}
                    <strong className="text-opex-orange-glow">
                      {Math.round(metrics.dioTarget)}
                      {dayUnit} (−{Math.round(metrics.dioSavedDays)}
                      {dayUnit})
                    </strong>
                  </li>
                  <li>
                    {isFr ? '3. Cash Libéré (BFR) : ' : '3. Cash Libertado (BFR): '}
                    {formatEuro(metrics.inventory)} × {metrics.stockRedPct}% ={' '}
                    <strong className="text-opex-orange-glow">+{formatEuro(metrics.cashFreed)}</strong>
                  </li>
                  <li>
                    {isFr ? '4. Économie Possession : ' : '4. Poupança Posse Stock: '}
                    {formatEuro(metrics.cashFreed)} × {metrics.carryingPct}% ={' '}
                    <strong className="text-white">
                      +{formatEuro(metrics.carryingSavedAnnual)}/{yearUnit}
                    </strong>
                  </li>
                </ol>
              </div>

              {/* SVG Before vs After Stock Comparison */}
              <div className="p-4 rounded-xl bg-opex-bg border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase text-opex-dark">
                    {isFr
                      ? 'Comparatif Avant vs Après (Stock & Cash Libéré)'
                      : 'Comparativo Antes vs. Depois (Stock & Cash Libertado)'}
                  </span>
                  <span className="text-xs font-mono font-bold text-opex-orange tabular-nums">
                    {metrics.cashPctRevenue.toFixed(1)}%{' '}
                    {isFr ? 'du CA Annuel' : 'da Faturação'}
                  </span>
                </div>

                <svg
                  viewBox="0 0 520 110"
                  className="w-full h-auto"
                  role="img"
                  aria-label={
                    isFr
                      ? 'Graphique comparatif avant et après sur les stocks et le cash libéré'
                      : 'Gráfico comparativo Antes vs Depois Stock e Cash Libertado'
                  }
                >
                  <text
                    x="8"
                    y="34"
                    fill="var(--opex-dark)"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {isFr ? 'AVANT (ACTUEL)' : 'ANTES (ATUAL)'}
                  </text>
                  <rect
                    x={stockSvgXStart}
                    y="14"
                    width={stockSvgMaxBarW}
                    height="28"
                    rx="4"
                    fill="var(--opex-slate-700)"
                  />
                  <text
                    x={stockSvgXStart + stockSvgMaxBarW - 10}
                    y="32"
                    textAnchor="end"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {formatEuro(metrics.inventory)} ({Math.round(metrics.dioCurrent)}
                    {dayUnit})
                  </text>

                  <text
                    x="8"
                    y="80"
                    fill="var(--opex-orange)"
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {isFr ? 'APRÈS (LEAN)' : 'DEPOIS (LEAN)'}
                  </text>
                  <rect
                    x={stockSvgXStart}
                    y="60"
                    width={wTarget}
                    height="28"
                    rx="4"
                    fill="var(--opex-dark)"
                  />
                  {wTarget > 115 && (
                    <text
                      x={stockSvgXStart + 10}
                      y="78"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {formatEuro(metrics.targetInventory)}
                    </text>
                  )}

                  <rect
                    x={stockSvgXStart + wTarget}
                    y="60"
                    width={wFreed}
                    height="28"
                    rx="4"
                    fill="var(--opex-orange)"
                  />
                  {wFreed > 85 && (
                    <text
                      x={stockSvgXStart + wTarget + wFreed / 2}
                      y="78"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      +{formatEuro(metrics.cashFreed)}
                    </text>
                  )}
                </svg>

                <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono pt-1">
                  <div className="flex items-center gap-2 text-opex-dark font-semibold">
                    <span className="w-3 h-3 rounded-xs bg-opex-dark inline-block" />
                    <span>{isFr ? 'Stock Cible Lean' : 'Stock Alvo Lean'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-opex-orange font-bold">
                    <span className="w-3 h-3 rounded-xs bg-opex-orange inline-block" />
                    <span>
                      {isFr ? 'Cash Libéré (Trésorerie)' : 'Cash Libertado (Tesouraria)'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* 3. CONSOLIDATED EXECUTIVE IMPACT & 90-DAY GEMBA-FIRST ROADMAP */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-opex-orange">
                {isFr
                  ? 'SYNTHÈSE EXÉCUTIVE · FEUILLE DE ROUTE GEMBA-FIRST (90 JOURS)'
                  : 'SÍNTESE EXECUTIVA · ROTEIRO GEMBA-FIRST (90 DIAS)'}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-opex-dark mt-0.5">
                {isFr
                  ? 'Impact Financier Consolidé & Plan d’Exécution Terrain'
                  : 'Impacto Financeiro Consolidado & Plano de Execução no Terreno'}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 no-print">
              <button
                type="button"
                onClick={handleCopySummary}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border font-mono text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  isCopied
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-opex-bg hover:bg-slate-200 text-opex-dark border-slate-200'
                }`}
              >
                {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>
                  {isCopied
                    ? isFr
                      ? '✓ Résumé copié !'
                      : '✓ Resumo copiado!'
                    : isFr
                      ? 'Copier le Résumé'
                      : 'Copiar Resumo'}
                </span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                disabled={isExportingPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-opex-dark hover:bg-slate-800 disabled:opacity-75 text-white font-mono text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>
                  {isExportingPdf
                    ? isFr
                      ? 'Génération PDF...'
                      : 'A gerar PDF...'
                    : isFr
                      ? 'Imprimer / PDF'
                      : 'Imprimir / PDF'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setDebriefOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-mono text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>{isFr ? 'Planifier Débriefing Gemba' : 'Agendar Debriefing Gemba'}</span>
              </button>
              <button
                type="button"
                onClick={handleTransferToSiteForm}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-opex-orange-soft hover:bg-opex-orange-soft-strong text-opex-orange border border-opex-orange/40 font-mono text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{isFr ? 'Joindre au Diagnostic' : 'Anexar ao Diagnóstico'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Consolidated Strict Separation Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-6 rounded-xl bg-opex-dark text-white border border-slate-800 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono font-bold uppercase tracking-wider">
                  <span className="text-opex-orange-glow">
                    {isFr
                      ? '1. IMPACT COMPTE DE RÉSULTAT (EBITDA / AN)'
                      : '1. IMPACTO NA CONTA DE EXPLORAÇÃO (EBITDA / ANO)'}
                  </span>
                  <span className="text-slate-400">
                    {isFr ? 'RÉCURRENT ANNUEL' : 'RECORRENTE ANUAL'}
                  </span>
                </div>
                <p className="text-3xl sm:text-4xl font-bold font-mono text-white tabular-nums">
                  {formatEuro(metrics.totalRecurringEbitda)}/{yearUnit}
                </p>
                <p className="text-xs text-slate-300">
                  {isFr
                    ? 'Amélioration structurelle de la rentabilité opérationnelle chaque année :'
                    : 'Melhoria estrutural da rentabilidade operacional todos os anos:'}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 space-y-1.5 font-mono text-xs tabular-nums">
                <div className="flex items-center justify-between text-slate-200">
                  <span>
                    {isFr
                      ? `· Gain TRS (+${metrics.trsGainPts} pts)`
                      : `· Ganho TRS (+${metrics.trsGainPts} pts)`}
                  </span>
                  <span className="font-bold text-white">
                    +{formatEuro(metrics.trsEbitdaGain)}/{yearUnit}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-200">
                  <span>
                    {isFr
                      ? `· Économie Possession (${metrics.carryingPct}%)`
                      : `· Poupança Posse Stock (${metrics.carryingPct}%)`}
                  </span>
                  <span className="font-bold text-white">
                    +{formatEuro(metrics.carryingSavedAnnual)}/{yearUnit}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-opex-orange-soft border-2 border-opex-orange flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono font-bold uppercase tracking-wider">
                  <span className="text-opex-orange">
                    {isFr
                      ? '2. IMPACT TRÉSORERIE (CASH LIBÉRÉ BFR)'
                      : '2. IMPACTO NA TESOURARIA (CASH LIBERTADO BFR)'}
                  </span>
                  <span className="text-opex-dark">
                    {isFr ? 'CASH ONE-SHOT' : 'CAIXA ONE-SHOT'}
                  </span>
                </div>
                <p className="text-3xl sm:text-4xl font-bold font-mono text-opex-dark tabular-nums">
                  {formatEuro(metrics.cashFreed)}
                </p>
                <p className="text-xs text-slate-700">
                  {isFr
                    ? 'Liquidité immédiate convertie du stock immobilisé vers la trésorerie :'
                    : 'Liquidez imediata convertida de stock imobilizado para conta bancária:'}
                </p>
              </div>

              <div className="pt-3 border-t border-opex-orange/30 space-y-1.5 font-mono text-xs tabular-nums">
                <div className="flex items-center justify-between text-opex-dark">
                  <span>{isFr ? '· Réduction de Stock' : '· Redução de Stock'}</span>
                  <span className="font-bold">
                    {formatEuro(metrics.inventory)} → {formatEuro(metrics.targetInventory)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-opex-dark">
                  <span>{isFr ? '· Couverture DIO' : '· Cobertura DIO'}</span>
                  <span className="font-bold text-opex-orange">
                    {Math.round(metrics.dioCurrent)}
                    {dayUnit} → {Math.round(metrics.dioTarget)}
                    {dayUnit} (-{Math.round(metrics.dioSavedDays)}{' '}
                    {isFr ? 'jours' : 'dias'})
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic 90-Day Gemba-First Action Roadmap */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-base sm:text-lg font-extrabold text-opex-dark">
                {isFr
                  ? 'Leviers Prioritaires Recommandés pour Votre Profil Opérationnel'
                  : 'Alavancas Prioritárias Recomendadas para o Seu Perfil Operacional'}
              </h4>
              <span className="font-mono text-xs font-semibold text-slate-600">
                {profileTag}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {roadmapCards.map((card) => (
                <div
                  key={card.horizon}
                  className="rounded-xl border border-slate-200 bg-opex-bg p-5 space-y-3"
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-opex-orange">
                    {card.horizon}
                  </p>
                  <h5 className="font-display font-bold text-base text-opex-dark border-b border-slate-200 pb-2.5">
                    {card.title}
                  </h5>
                  <ul className="space-y-2 pt-1">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                      >
                        <span className="text-opex-orange font-bold mt-0.5" aria-hidden="true">
                          ▸
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Unified Contact Strip */}
          <div className="rounded-xl bg-[#1E2229] text-white border border-slate-700 border-l-4 border-l-[#D75700] p-5 flex flex-wrap items-center justify-between gap-4 no-print">
            <p className="text-xs sm:text-sm font-medium text-gray-200">
              {isFr
                ? 'Validez ces chiffrages sur le Gemba ou planifiez un créneau direct avec Armandino Seixas :'
                : 'Valide estes números no Gemba ou agende diretamente com Armandino Seixas:'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={CALENDAR_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D75700] hover:bg-[#B84800] text-white font-mono text-xs font-bold transition-colors"
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>{isFr ? 'Agenda Direct' : 'Calendário'}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-opex-whatsapp hover:bg-opex-whatsapp-hover text-opex-dark font-mono text-xs font-bold transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={mailtoHref}
                className="px-3.5 py-2 rounded-lg bg-[#424B5A] hover:bg-slate-600 text-white font-mono text-xs font-semibold transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Inline Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-opex-dark text-white border border-slate-700 shadow-2xl font-mono text-xs no-print"
        >
          <Check className="w-4 h-4 text-opex-orange-glow shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Debriefing Modal */}
      {debriefOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sim-debrief-title"
          onClick={() => setDebriefOpen(false)}
          className="fixed inset-0 z-50 bg-opex-dark/80 backdrop-blur-xs flex items-center justify-center p-4 no-print"
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full overflow-hidden shadow-2xl focus:outline-none"
          >
            <div className="bg-opex-dark text-white p-5 sm:p-6 border-b-2 border-opex-orange flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-opex-orange-glow font-bold">
                  {isFr ? 'OPEX LEAN · DIAGNOSTIC TERRAIN' : 'OPEX LEAN · DIAGNÓSTICO DE TERRENO'}
                </p>
                <h3 id="sim-debrief-title" className="font-display text-lg font-extrabold mt-0.5">
                  {isFr
                    ? 'Planifier un Débriefing Gemba & Validation ROI'
                    : 'Agendar Debriefing Gemba & Validação ROI'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDebriefOpen(false)}
                aria-label={isFr ? 'Fermer' : 'Fechar'}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-opex-orange text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isFr
                  ? 'Transférez ces résultats vers le formulaire de diagnostic du site ou envoyez-les directement par e-mail à Armandino Seixas pour préparer un Gemba Walk ciblé.'
                  : 'Anexe estes resultados diretamente no formulário de diagnóstico do site ou envie-os por e-mail para preparar um Gemba Walk focado em Cash & TRS.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="debrief-company"
                    className="block text-[11px] font-mono font-semibold text-slate-600 mb-1"
                  >
                    {isFr ? 'Entreprise / Site Industriel' : 'Empresa / Unidade Industrial'}
                  </label>
                  <input
                    id="debrief-company"
                    type="text"
                    value={modalCompany}
                    onChange={(e) => setModalCompany(e.target.value)}
                    placeholder={isFr ? 'Ex : Industrie Atlantique SAS' : 'Ex: Indústria Ibérica S.A.'}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-opex-bg focus:bg-white focus:border-opex-orange focus:outline-none text-sm text-opex-dark"
                  />
                </div>
                <div>
                  <label
                    htmlFor="debrief-contact"
                    className="block text-[11px] font-mono font-semibold text-slate-600 mb-1"
                  >
                    {isFr ? 'Nom & Fonction' : 'Nome & Cargo'}
                  </label>
                  <input
                    id="debrief-contact"
                    type="text"
                    value={modalContact}
                    onChange={(e) => setModalContact(e.target.value)}
                    placeholder={isFr ? 'Ex : Marc Dupont — Directeur Usine' : 'Ex: João Silva — Diretor Industrial'}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-opex-bg focus:bg-white focus:border-opex-orange focus:outline-none text-sm text-opex-dark"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 font-mono text-xs text-opex-dark whitespace-pre-line leading-relaxed max-h-52 overflow-y-auto tabular-nums">
                {summaryText}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-slate-200">
                <a
                  href={CALENDAR_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-opex-bg hover:bg-slate-200 text-opex-dark border border-slate-200 font-mono text-xs font-bold transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-opex-orange shrink-0" />
                  <span>{isFr ? 'Agenda Direct' : 'Calendário Direto'}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border font-mono text-xs font-bold cursor-pointer transition-colors ${
                    isCopied
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-opex-bg hover:bg-slate-200 text-opex-dark border-slate-200'
                  }`}
                >
                  {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {isCopied
                      ? isFr
                        ? '✓ Résumé copié !'
                        : '✓ Resumo copiado!'
                      : isFr
                        ? 'Copier le Texte'
                        : 'Copiar Texto'}
                  </span>
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-opex-dark hover:bg-slate-800 text-white font-mono text-xs font-bold transition-colors"
                >
                  <span>{isFr ? `E-mail (${CONTACT_EMAIL})` : `Email (${CONTACT_EMAIL})`}</span>
                </a>
                <button
                  type="button"
                  onClick={handleTransferToSiteForm}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>{isFr ? 'Remplir Formulaire Site' : 'Preencher Formulário Site'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
