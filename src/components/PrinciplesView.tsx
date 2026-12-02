import { ChangeEvent, Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calendar,
  Check,
  ClipboardList,
  Compass,
  Copy,
  Download,
  Eye,
  Plus,
  Printer,
  RotateCcw,
  Settings2,
  Sparkles,
  Trash2,
  TrendingUp,
  Upload,
  Wrench,
  X,
} from 'lucide-react';
import { AppView, Language, TechnicalToolSpec } from '../types';
import { useModalA11y } from '../utils/useModalA11y';
import { ToolHeroBanner } from './ToolHeroBanner';
import {
  DiagnosticExportData,
  copyDiagnosticSummary,
  exportDiagnosticPdf,
} from '../utils/diagnosticExport';

const ToolsCatalogModal = lazy(() =>
  import('./ToolsCatalogModal').then((m) => ({ default: m.ToolsCatalogModal }))
);
import { toolsTechnicalSpecs } from '../data/principlesData';
import {
  diagnosticAxesMeta,
  diagnosticQuestions30,
  getDefaultEvolution6History,
  INDUSTRY_BENCHMARK,
  Maturity6Snapshot,
  maturityLevelsScale,
  SAMPLE_ANSWERS_30,
} from '../data/maturity6x30Data';
import {
  CALENDAR_CONTACT_URL,
  CONTACT_EMAIL,
  WHATSAPP_NUMBER,
} from '../data/homeData';

type DiagnosticTab = 'overview' | 'assessment' | 'results' | 'evolution';
type HorizonKey = '0-30' | '30-90' | '90+';

const STORAGE_KEY_ANSWERS = 'opex_lean_maturity_6x30_answers_v1';
const STORAGE_KEY_HISTORY = 'opex_lean_maturity_6x30_history_v1';

interface PrinciplesViewProps {
  lang: Language;
  onChangeLang?: (lang: Language) => void;
  onNavigate: (view: AppView, sectionId?: string, prefillNotes?: string) => void;
}

function sanitizeAnswers(raw: unknown): Record<number, 1 | 2 | 3 | 4 | 5> {
  if (!raw || typeof raw !== 'object') return {};
  const out: Record<number, 1 | 2 | 3 | 4 | 5> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const qId = parseInt(k, 10);
    const val = parseInt(String(v), 10);
    if (!Number.isNaN(qId) && qId >= 1 && qId <= 30 && val >= 1 && val <= 5) {
      out[qId] = val as 1 | 2 | 3 | 4 | 5;
    }
  }
  return out;
}

function sanitizeAxisScores(arr: unknown): [number, number, number, number, number, number] | null {
  if (!Array.isArray(arr) || arr.length !== 6) return null;
  const cleaned = arr.map((v) => {
    const n = parseFloat(String(v));
    if (Number.isNaN(n)) return 2.5;
    return Number(Math.min(5, Math.max(1, n)).toFixed(2));
  });
  return cleaned as [number, number, number, number, number, number];
}

function calcAxisAverage(scores: number[]): number {
  if (scores.length === 0) return 0;
  return scores.reduce((acc, v) => acc + v, 0) / scores.length;
}

function getMaturityLevel(avg: number) {
  if (avg >= 4.3) return maturityLevelsScale[4];
  if (avg >= 3.5) return maturityLevelsScale[3];
  if (avg >= 2.6) return maturityLevelsScale[2];
  if (avg >= 1.8) return maturityLevelsScale[1];
  return maturityLevelsScale[0];
}

export function PrinciplesView({ lang, onChangeLang, onNavigate }: PrinciplesViewProps) {
  const isFr = lang === 'fr';

  // Active sub-view within the 6-Axis / 30-Question Lean Maturity Diagnostic
  const [activeTab, setActiveTab] = useState<DiagnosticTab>('overview');
  const [activeAxisIdx, setActiveAxisIdx] = useState<number>(0);
  const assessmentTopRef = useRef<HTMLDivElement | null>(null);

  const scrollToAxisStart = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (assessmentTopRef.current) {
          const top = assessmentTopRef.current.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  };

  // Persistent 30-Question Answers (1..5 per question)
  const [answers, setAnswers] = useState<Record<number, 1 | 2 | 3 | 4 | 5>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_ANSWERS) || 'null');
      return sanitizeAnswers(saved);
    } catch {
      return {};
    }
  });

  // Persistent 6-Axis Evolution History
  const [history, setHistory] = useState<Maturity6Snapshot[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORY) || 'null');
      if (Array.isArray(saved) && saved.length > 0) {
        const valid = saved
          .filter((item) => item && typeof item.date === 'string' && sanitizeAxisScores(item.axisScores))
          .map((item) => ({
            ...item,
            axisScores: sanitizeAxisScores(item.axisScores)!,
          }));
        if (valid.length > 0) return valid;
      }
    } catch {
      // ignore storage errors
    }
    return getDefaultEvolution6History();
  });

  // Comparison Overlay & History State
  const [showBaselineOverlay, setShowBaselineOverlay] = useState(true);
  const [selectedBaselineIdx, setSelectedBaselineIdx] = useState(0);
  const [snapshotDate, setSnapshotDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [snapshotLabel, setSnapshotLabel] = useState('');
  const [activeEvoPointIdx, setActiveEvoPointIdx] = useState<number | null>(null);

  // Modals & Toast
  const [drawerTool, setDrawerTool] = useState<TechnicalToolSpec | null>(null);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const drawerModalRef = useRef<HTMLDivElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useModalA11y(drawerTool !== null, drawerModalRef, () => setDrawerTool(null));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ANSWERS, JSON.stringify(answers));
    } catch {
      // ignore
    }
  }, [answers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2800);
  };

  // =========================================================================
  // CORE METRICS (6 AXES × 5 QUESTIONS = 30)
  // =========================================================================
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / 30) * 100);

  const axisStats = useMemo(() => {
    return diagnosticAxesMeta.map((axis) => {
      const qs = diagnosticQuestions30.filter((q) => q.axisId === axis.id);
      const answeredQs = qs.filter((q) => answers[q.id] !== undefined);
      const rawAvg =
        answeredQs.length > 0
          ? answeredQs.reduce((acc, q) => acc + answers[q.id], 0) / answeredQs.length
          : 0;
      const effectiveScore = answeredQs.length > 0 ? Number(rawAvg.toFixed(2)) : 1.0;
      return {
        axis,
        totalQuestions: qs.length,
        answeredCount: answeredQs.length,
        hasAnswers: answeredQs.length > 0,
        score: effectiveScore,
        gapToBenchmark: Number((effectiveScore - axis.benchmark).toFixed(2)),
      };
    });
  }, [answers]);

  const axisScoresArray = useMemo(
    () =>
      axisStats.map((s) => s.score) as [number, number, number, number, number, number],
    [axisStats]
  );

  const globalScore = useMemo(() => {
    if (answeredCount === 0) return 0;
    const sum = Object.values(answers).reduce((acc, v) => acc + v, 0);
    return Number((sum / answeredCount).toFixed(2));
  }, [answers, answeredCount]);

  const effectiveGlobalScore = answeredCount > 0 ? globalScore : 1.0;
  const currentMaturity = getMaturityLevel(effectiveGlobalScore);
  const benchmarkDelta = Number((effectiveGlobalScore - INDUSTRY_BENCHMARK).toFixed(2));

  const safeBaselineIdx = Math.min(selectedBaselineIdx, Math.max(0, history.length - 1));
  const baselineSnap = history[safeBaselineIdx] ?? null;

  // Dynamic 3-Horizon Action Plan (lowest scoring questions grouped across 0-30, 30-90, 90+)
  const prioritizedActionsByHorizon = useMemo(() => {
    const scoredList = diagnosticQuestions30
      .map((q) => ({
        question: q,
        score: answers[q.id] ?? 0,
        isAnswered: answers[q.id] !== undefined,
      }))
      .sort((a, b) => {
        if (a.isAnswered && !b.isAnswered) return -1;
        if (!a.isAnswered && b.isAnswered) return 1;
        return a.score - b.score || a.question.id - b.question.id;
      });

    const grouped: Record<HorizonKey, typeof scoredList> = {
      '0-30': [],
      '30-90': [],
      '90+': [],
    };

    for (const item of scoredList) {
      if (item.isAnswered && item.score >= 4) continue;
      if (grouped[item.question.horizon].length < 3) {
        grouped[item.question.horizon].push(item);
      }
    }

    // Ensure at least 2 concrete recommendations per horizon even if user scored high
    (['0-30', '30-90', '90+'] as HorizonKey[]).forEach((h) => {
      if (grouped[h].length === 0) {
        grouped[h] = scoredList.filter((item) => item.question.horizon === h).slice(0, 2);
      }
    });

    return grouped;
  }, [answers]);

  // =========================================================================
  // ACTIONS: DEMO, RESET, SNAPSHOT, IMPORT/EXPORT, CLIPBOARD
  // =========================================================================
  const loadSampleDiagnostic = (goToTab: DiagnosticTab = 'results') => {
    setAnswers({ ...SAMPLE_ANSWERS_30 });
    setActiveTab(goToTab);
    showToast(
      isFr
        ? 'Simulation exemple chargée (30/30 réponses terrain).'
        : 'Simulação exemplo carregada (30/30 respostas de terreno).'
    );
  };

  const resetAssessment = () => {
    setAnswers({});
    setActiveAxisIdx(0);
    scrollToAxisStart();
    showToast(
      isFr
        ? 'Questionnaire réinitialisé (0/30 réponses).'
        : 'Questionário reiniciado (0/30 respostas).'
    );
  };

  const saveSnapshot = () => {
    const cleanDate = snapshotDate || new Date().toISOString().slice(0, 10);
    const defaultLabel = snapshotLabel.trim();
    const labelPt = defaultLabel || `Auditoria ${cleanDate}`;
    const labelFr = defaultLabel || `Audit ${cleanDate}`;

    const entry: Maturity6Snapshot = {
      id: `snap6-${Date.now()}`,
      date: cleanDate,
      labelPt,
      labelFr,
      axisScores: [...axisScoresArray] as [number, number, number, number, number, number],
    };

    setHistory((prev) =>
      [...prev, entry].sort((a, b) => a.date.localeCompare(b.date))
    );
    setSnapshotLabel('');
    showToast(
      isFr
        ? `Jalon « ${labelFr} » enregistré dans l’évolution.`
        : `Marco "${labelPt}" guardado no histórico.`
    );
  };

  const deleteSnapshot = (id: string) => {
    if (history.length <= 1) {
      showToast(
        isFr
          ? 'Conservez au moins un point de référence.'
          : 'Mantenha pelo menos um ponto de referência.'
      );
      return;
    }
    setHistory((prev) => prev.filter((item) => item.id !== id));
    setSelectedBaselineIdx(0);
    setActiveEvoPointIdx(null);
    showToast(isFr ? 'Jalon supprimé.' : 'Marco removido.');
  };

  const resetHistoryToDemo = () => {
    setHistory(getDefaultEvolution6History());
    setSelectedBaselineIdx(0);
    setActiveEvoPointIdx(null);
    showToast(
      isFr
        ? 'Courbe d’évolution exemple restaurée (J0 → J+90).'
        : 'Histórico exemplo restaurado (D0 → D+90).'
    );
  };

  const openTool = (toolKey: string) => {
    const spec = toolsTechnicalSpecs[toolKey];
    if (spec) {
      setDrawerTool(spec);
    } else {
      setCatalogOpen(true);
    }
  };

  const getDiagnosticExportData = (): DiagnosticExportData => {
    const levelLabel = currentMaturity.title[lang];
    const topRecs = [
      ...prioritizedActionsByHorizon['0-30'],
      ...prioritizedActionsByHorizon['30-90'],
      ...prioritizedActionsByHorizon['90+'],
    ]
      .slice(0, 8)
      .map(
        (item) =>
          `[${item.question.horizon}${isFr ? 'j' : 'd'}] ${item.question.title[lang]} — ${item.question.actionHint[lang]}`
      );

    return {
      title: isFr
        ? 'Diagnostic Maturite Lean 6 Axes (30 Questions)'
        : 'Diagnostico Maturidade Lean 6 Eixos (30 Perguntas)',
      subtitle: isFr
        ? "Synthese Executive & Plan d'Action Terrain"
        : 'Sintese Executiva & Plano de Acao Terreno',
      globalScore: {
        value: `${effectiveGlobalScore.toFixed(2)} / 5.00`,
        label: isFr ? 'INDICE GLOBAL DE MATURITÉ' : 'ÍNDICE GLOBAL DE MATURIDADE',
        interpretation: `${levelLabel} (Benchmark ${INDUSTRY_BENCHMARK.toFixed(2)})`,
      },
      summaryText: currentMaturity.summary[lang],
      metrics: axisStats.map((s) => ({
        label: s.axis.title[lang],
        value: `${s.score.toFixed(2)} / 5.00`,
        max: 5,
        percentage: (s.score / 5) * 100,
      })),
      recommendations: topRecs,
      lang: isFr ? 'fr-FR' : 'pt-PT',
      fileNamePrefix: 'Maturite-Lean-6-Axes',
    };
  };

  const copyExecutiveReport = async () => {
    const ok = await copyDiagnosticSummary(getDiagnosticExportData());
    if (ok) {
      setIsCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setIsCopied(false), 2500);
      showToast(isFr ? '✓ Résumé copié !' : '✓ Resumo copiado!');
    } else {
      showToast(isFr ? 'Impossible de copier automatiquement.' : 'Não foi possível copiar automaticamente.');
    }
  };

  const handleExportPdf = () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    const exportData = getDiagnosticExportData();
    window.setTimeout(() => {
      exportDiagnosticPdf(exportData);
      window.setTimeout(() => {
        setIsExportingPdf(false);
      }, 600);
    }, 60);
  };

  const exportJson = () => {
    const payload = {
      app: 'opex-lean-maturity-6x30',
      version: 2,
      exportedAt: new Date().toISOString(),
      answers,
      axisScores: axisScoresArray,
      history,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `opex-lean-maturite-6eixos-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(isFr ? 'Diagnostic exporté (JSON).' : 'Diagnóstico exportado (JSON).');
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as {
        answers?: unknown;
        history?: unknown;
      };
      const cleanAnswers = sanitizeAnswers(parsed?.answers);
      if (Object.keys(cleanAnswers).length > 0) {
        setAnswers(cleanAnswers);
      }
      if (Array.isArray(parsed?.history) && parsed.history.length > 0) {
        const validHistory = parsed.history
          .filter(
            (item): item is Maturity6Snapshot =>
              Boolean(item) &&
              typeof item === 'object' &&
              typeof (item as Maturity6Snapshot).date === 'string' &&
              Boolean(sanitizeAxisScores((item as Maturity6Snapshot).axisScores))
          )
          .map((item, idx) => ({
            id: typeof item.id === 'string' ? item.id : `imp6-${Date.now()}-${idx}`,
            date: item.date.slice(0, 10),
            labelPt: typeof item.labelPt === 'string' ? item.labelPt : `Auditoria #${idx + 1}`,
            labelFr: typeof item.labelFr === 'string' ? item.labelFr : `Audit #${idx + 1}`,
            axisScores: sanitizeAxisScores(item.axisScores)!,
          }));
        if (validHistory.length > 0) {
          setHistory(validHistory);
          setSelectedBaselineIdx(0);
        }
      }
      showToast(isFr ? 'Diagnostic importé avec succès !' : 'Diagnóstico importado com sucesso!');
    } catch {
      showToast(isFr ? 'Fichier JSON invalide.' : 'Ficheiro JSON inválido.');
    }
  };

  // =========================================================================
  // 6-AXIS HEXAGONAL RADAR SVG GEOMETRY (Scale 0..5, Benchmark 3.50)
  // =========================================================================
  const radarGeometry = useMemo(() => {
    const cx = 190;
    const cy = 168;
    const maxR = 112;
    const n = 6;
    const step = (Math.PI * 2) / n;

    const gridPolygons = [1, 2, 3, 4, 5].map((lvl) => {
      const r = (lvl / 5) * maxR;
      const pts: string[] = [];
      for (let i = 0; i < n; i++) {
        const angle = -Math.PI / 2 + i * step;
        pts.push(
          `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`
        );
      }
      return { lvl, pts: pts.join(' ') };
    });

    const benchmarkPts: string[] = [];
    const axes = axisStats.map((st, i) => {
      const angle = -Math.PI / 2 + i * step;
      const xEnd = cx + maxR * Math.cos(angle);
      const yEnd = cy + maxR * Math.sin(angle);
      const labelR = maxR + 22;
      const lx = cx + labelR * Math.cos(angle);
      const ly = cy + labelR * Math.sin(angle);
      const anchor: 'start' | 'end' | 'middle' =
        Math.cos(angle) > 0.25 ? 'start' : Math.cos(angle) < -0.25 ? 'end' : 'middle';

      const rVal = (st.score / 5) * maxR;
      const vx = cx + rVal * Math.cos(angle);
      const vy = cy + rVal * Math.sin(angle);

      const rBench = (st.axis.benchmark / 5) * maxR;
      benchmarkPts.push(
        `${(cx + rBench * Math.cos(angle)).toFixed(1)},${(cy + rBench * Math.sin(angle)).toFixed(1)}`
      );

      const bVal = baselineSnap ? (baselineSnap.axisScores[i] / 5) * maxR : 0;
      const bx = cx + bVal * Math.cos(angle);
      const by = cy + bVal * Math.sin(angle);

      return {
        xEnd,
        yEnd,
        lx,
        ly,
        anchor,
        shortLabel: st.axis.shortLabel[lang],
        vx,
        vy,
        bx,
        by,
        score: st.score,
      };
    });

    return {
      cx,
      cy,
      gridPolygons,
      benchmarkPoly: benchmarkPts.join(' '),
      axes,
      currentPoly: axes.map((a) => `${a.vx.toFixed(1)},${a.vy.toFixed(1)}`).join(' '),
      baselinePoly: axes.map((a) => `${a.bx.toFixed(1)},${a.by.toFixed(1)}`).join(' '),
    };
  }, [axisStats, baselineSnap, lang]);

  // =========================================================================
  // EVOLUTION LINE CHART SVG GEOMETRY (Scale 1.00 .. 5.00)
  // =========================================================================
  const evolutionGeometry = useMemo(() => {
    const w = 640;
    const h = 255;
    const padL = 46;
    const padR = 28;
    const padT = 22;
    const padB = 42;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const yFor = (val: number) => padT + plotH - ((val - 1) / 4) * plotH;
    const gridLevels = [1, 2, 3, 3.5, 4, 5].map((val) => ({
      val,
      y: yFor(val),
      isBenchmark: val === INDUSTRY_BENCHMARK,
    }));

    const count = history.length;
    const points = history.map((snap, idx) => {
      const avg = calcAxisAverage(snap.axisScores);
      const x = count === 1 ? padL + plotW / 2 : padL + (idx / (count - 1)) * plotW;
      const y = yFor(avg);
      return { x, y, avg, snap, idx };
    });

    const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath =
      points.length > 1
        ? `M ${points[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} L ${points
            .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
            .join(' L ')} L ${points[points.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
        : '';

    return { w, h, padL, padR, gridLevels, points, polyline, areaPath };
  }, [history]);

  // Active axis questions in View 2
  const activeAxisMeta = diagnosticAxesMeta[activeAxisIdx] ?? diagnosticAxesMeta[0];
  const activeAxisQuestions = diagnosticQuestions30.filter(
    (q) => q.axisId === activeAxisMeta.id
  );

  // Links for WhatsApp / Email / Diagnostic prefill
  const scoreStr = effectiveGlobalScore.toFixed(2);
  const shareSummary = isFr
    ? `Diagnostic Maturité OpEx Lean 6 Axes (${scoreStr}/5.00 · ${currentMaturity.title.fr}) :\n` +
      axisStats.map((s) => `- ${s.axis.shortLabel.fr} : ${s.score.toFixed(2)}/5.00`).join('\n')
    : `Diagnóstico Maturidade OpEx Lean 6 Eixos (${scoreStr}/5.00 · ${currentMaturity.title.pt}):\n` +
      axisStats.map((s) => `- ${s.axis.shortLabel.pt}: ${s.score.toFixed(2)}/5.00`).join('\n');

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    (isFr
      ? 'Bonjour Armandino, voici les résultats de mon diagnostic 6 Axes OpEx Lean :\n'
      : 'Olá Armandino, seguem os resultados do meu diagnóstico 6 Eixos OpEx Lean:\n') +
      shareSummary
  )}`;
  const mailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    isFr
      ? `Diagnostic 6 Axes OpEx Lean (${scoreStr}/5.00)`
      : `Diagnóstico 6 Eixos OpEx Lean (${scoreStr}/5.00)`
  )}&body=${encodeURIComponent(shareSummary)}`;

  const prefillDiagnosticNotes = isFr
    ? `[Diagnostic 6 Axes / 30Q : ${scoreStr}/5.00 (${currentMaturity.title.fr}) | ${axisStats
        .slice()
        .sort((a, b) => a.score - b.score)
        .slice(0, 2)
        .map((s) => `${s.axis.shortLabel.fr}: ${s.score.toFixed(2)}`)
        .join(', ')}]`
    : `[Diagnóstico 6 Eixos / 30P: ${scoreStr}/5.00 (${currentMaturity.title.pt}) | ${axisStats
        .slice()
        .sort((a, b) => a.score - b.score)
        .slice(0, 2)
        .map((s) => `${s.axis.shortLabel.pt}: ${s.score.toFixed(2)}`)
        .join(', ')}]`;

  const activeEvoPoint =
    activeEvoPointIdx !== null ? evolutionGeometry.points[activeEvoPointIdx] ?? null : null;

  return (
    <div className="bg-opex-bg min-h-screen">
      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 right-5 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-opex-dark text-white border border-slate-700 shadow-2xl font-mono text-xs no-print"
        >
          <Check className="w-4 h-4 text-opex-orange-glow shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* ===================================================================
           WORKSHOP SUB-BAR & BACK NAVIGATION (NO DUPLICATE HEADER)
      ==================================================================== */}
      <div className="bg-opex-dark text-white border-b-2 border-opex-orange no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-opex-orange-glow transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isFr ? 'Retour à l’accueil' : 'Voltar ao início'}</span>
              </button>
              <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <h1 className="font-display text-sm sm:text-base font-extrabold text-white tracking-tight">
                {isFr
                  ? '9 Principes · 6 Axes · 30 Questions Gemba'
                  : '9 Princípios · 6 Eixos · 30 Perguntas Gemba'}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('hub')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>{isFr ? 'Hub des Outils' : 'Hub Diagnósticos'}</span>
              </button>
              <button
                type="button"
                onClick={() => loadSampleDiagnostic('results')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-opex-orange-glow" />
                <span>{isFr ? 'Simulation Exemple' : 'Simulação Exemplo'}</span>
              </button>
              <button
                type="button"
                onClick={() => setCatalogOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Wrench className="w-3.5 h-3.5 text-opex-orange" />
                <span>{isFr ? '73 Fiches Terrain' : '73 Fichas Terreno'}</span>
              </button>
            </div>
          </div>

          {/* Persistent 4-Tab Workspace Navigation */}
          <nav
            aria-label={isFr ? 'Navigation du diagnostic' : 'Navegação do diagnóstico'}
            className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800"
          >
            {(
              [
                {
                  id: 'overview' as DiagnosticTab,
                  icon: Compass,
                  label: isFr ? '1. Méthode & Échelle' : '1. Método & Escala',
                },
                {
                  id: 'assessment' as DiagnosticTab,
                  icon: ClipboardList,
                  label: isFr
                    ? `2. Questionnaire (${answeredCount}/30)`
                    : `2. Questionário (${answeredCount}/30)`,
                },
                {
                  id: 'results' as DiagnosticTab,
                  icon: BarChart3,
                  label: isFr ? '3. Radar & Plan 90j' : '3. Radar & Plano 90d',
                },
                {
                  id: 'evolution' as DiagnosticTab,
                  icon: TrendingUp,
                  label: isFr ? '4. Évolution Temporelle' : '4. Evolução Temporal',
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    setActiveTab(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-opex-orange text-white'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ===================================================================
           MAIN 4-VIEW WORKSPACE
      ==================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* -----------------------------------------------------------------
             VIEW 1: VISÃO GERAL, METODOLOGIA, ESCALA 1-5 & 9 PRINCÍPIOS
        ------------------------------------------------------------------ */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Unified Tech-Industrial Hero Banner */}
            <ToolHeroBanner
              asHeading="h2"
              badge={
                isFr
                  ? 'OUTIL DE DIAGNOSTIC OPEX LEAN · 9 PRINCIPES'
                  : 'FERRAMENTA DE DIAGNÓSTICO OPEX LEAN · 9 PRINCÍPIOS'
              }
              title={
                isFr
                  ? 'MATURITÉ LEAN : 9 PRINCIPES & 6 AXES TERRAIN'
                  : 'MATURIDADE LEAN: 9 PRINCÍPIOS & 6 EIXOS DE TERRENO'
              }
              description={
                isFr
                  ? 'Évaluez votre maturité opérationnelle sur 6 dimensions clés et 30 situations observables sur le terrain. Obtenez immédiatement votre score global, votre graphique Radar face au benchmark (3.50) et un plan d’action à 90 jours relié aux fiches techniques.'
                  : 'Avalie a sua maturidade operacional em 6 dimensões-chave e 30 situações observáveis no terreno. Obtenha de imediato a sua pontuação global, gráfico Radar face ao benchmark (3.50) e plano de ação a 90 dias ligado às fichas técnicas.'
              }
              stats={[
                { value: '6', label: isFr ? 'AXES GEMBA' : 'EIXOS GEMBA' },
                { value: '30', label: isFr ? 'QUESTIONS' : 'PERGUNTAS' },
                { value: '~10 min', label: isFr ? 'DURÉE' : 'DURAÇÃO' },
                { value: '1–5', label: isFr ? 'NIVEAUX MATURITÉ' : 'NÍVEIS MATURIDADE' },
              ]}
              actions={
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('assessment')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D75700] hover:bg-[#B84800] text-white font-bold text-sm tracking-wide transition shadow-md cursor-pointer"
                  >
                    <span>
                      {isFr ? 'Démarrer le Test (30 Questions)' : 'Iniciar Teste (30 Perguntas)'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => loadSampleDiagnostic('results')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#424B5A]/80 hover:bg-[#424B5A] text-white border border-gray-500 font-semibold text-sm transition cursor-pointer"
                  >
                    <BarChart3 className="w-4 h-4 text-opex-orange-bright" />
                    <span>{isFr ? 'Voir Exemple Radar' : 'Ver Exemplo Radar'}</span>
                  </button>
                </>
              }
            />

            {/* Compact 5-Level Maturity Scale Reference */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-opex-dark">
                    {isFr ? 'Échelle de Maturité Lean — Niveaux 1 à 5' : 'Escala de Maturidade Lean — Níveis 1 a 5'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    {isFr
                      ? 'Repère des 5 niveaux utilisés pour noter chaque question du diagnostic.'
                      : 'Referência dos 5 níveis utilizados para classificar cada pergunta do diagnóstico.'}
                  </p>
                </div>
                <span className="text-xs font-mono uppercase text-slate-500">
                  {isFr ? 'Modèle OpEx Lean' : 'Modelo OpEx Lean'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {maturityLevelsScale.map((lvl) => (
                  <div
                    key={lvl.level}
                    className="p-4 rounded-xl border border-slate-200 bg-opex-bg text-opex-dark flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-opex-orange font-bold">
                          {isFr ? `Niv. ${lvl.level}` : `Nív. ${lvl.level}`}
                        </span>
                        <span className="text-slate-500 tabular-nums">{lvl.range}</span>
                      </div>
                      <p className="font-display font-bold text-sm leading-snug">
                        {lvl.shortTag[lang]}
                      </p>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {lvl.summary[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* -----------------------------------------------------------------
             VIEW 2: QUESTIONÁRIO INTERATIVO (6 EIXOS × 5 PERGUNTAS = 30)
        ------------------------------------------------------------------ */}
        {activeTab === 'assessment' && (
          <div ref={assessmentTopRef} className="space-y-6">
            {/* Global Progress + Axis Stepper */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-opex-orange">
                    {isFr
                      ? 'AUTO-ÉVALUATION STRUCTURÉE (5 QUESTIONS PAR AXE)'
                      : 'AUTOAVALIAÇÃO ESTRUTURADA (5 PERGUNTAS POR EIXO)'}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-opex-dark">
                    {isFr
                      ? 'Questionnaire de Maturité Lean — 6 Axes (30 Questions)'
                      : 'Questionário de Maturidade Lean — 6 Eixos (30 Perguntas)'}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-bold text-opex-dark tabular-nums">
                    {answeredCount} / 30 {isFr ? 'répondues' : 'respondidas'} ({progressPct}%)
                  </span>
                  <button
                    type="button"
                    onClick={() => loadSampleDiagnostic('assessment')}
                    className="px-3 py-1.5 rounded-lg bg-opex-bg hover:bg-slate-200 text-opex-dark border border-slate-200 font-mono text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {isFr ? 'Préremplir Exemple' : 'Preencher Exemplo'}
                  </button>
                  <button
                    type="button"
                    onClick={resetAssessment}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-500 hover:text-opex-orange cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Réinitialiser' : 'Reiniciar'}</span>
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 rounded-full bg-opex-bg overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-opex-orange transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {/* 6-Axis Selector Tabs */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {axisStats.map((st, idx) => {
                  const isActive = idx === activeAxisIdx;
                  const isComplete = st.answeredCount === st.totalQuestions;
                  return (
                    <button
                      key={st.axis.id}
                      type="button"
                      onClick={() => {
                        setActiveAxisIdx(idx);
                        scrollToAxisStart();
                      }}
                      className={`text-left p-3 rounded-xl border transition-colors cursor-pointer space-y-1 ${
                        isActive
                          ? 'bg-opex-dark text-white border-opex-orange'
                          : 'bg-opex-bg text-opex-dark border-slate-200 hover:border-opex-orange'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className={isActive ? 'text-opex-orange-glow font-bold' : 'text-opex-orange font-bold'}>
                          {st.axis.id}
                        </span>
                        <span
                          className={`tabular-nums ${
                            isComplete
                              ? isActive
                                ? 'text-opex-orange-glow font-bold'
                                : 'text-opex-orange font-bold'
                              : isActive
                                ? 'text-slate-300'
                                : 'text-slate-500'
                          }`}
                        >
                          {st.answeredCount}/5
                        </span>
                      </div>
                      <p className="font-semibold text-xs leading-snug truncate">
                        {st.axis.shortLabel[lang]}
                      </p>
                      <p
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {st.hasAnswers ? `${st.score.toFixed(2)} / 5.00` : '— / 5.00'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Active Axis Header + 5 Questions */}
            <section className="space-y-4">
              <div className="rounded-2xl bg-opex-dark text-white p-5 sm:p-6 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-opex-orange-glow">
                    {isFr ? `AXE ${activeAxisMeta.id} SUR 06` : `EIXO ${activeAxisMeta.id} DE 06`}
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-white mt-0.5">
                    {activeAxisMeta.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    {activeAxisMeta.subtitle[lang]}
                  </p>
                </div>
                <div className="shrink-0 font-mono text-right tabular-nums">
                  <p className="text-[11px] text-slate-400 uppercase">
                    {isFr ? 'Moyenne Axe' : 'Média Eixo'}
                  </p>
                  <p className="text-2xl font-extrabold text-opex-orange-glow">
                    {axisStats[activeAxisIdx]?.hasAnswers
                      ? `${axisStats[activeAxisIdx].score.toFixed(2)} / 5`
                      : '— / 5'}
                  </p>
                </div>
              </div>

              {activeAxisQuestions.map((q) => {
                const chosenScore = answers[q.id];
                return (
                  <article
                    key={q.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-200">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                          <span className="font-bold text-opex-orange">{q.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {isFr ? 'Horizon' : 'Horizonte'} {q.horizon}
                            {isFr ? 'j' : 'd'}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-base sm:text-lg text-opex-dark">
                          {q.title[lang]}
                        </h4>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {q.tools.map((toolKey) => (
                          <button
                            key={toolKey}
                            type="button"
                            onClick={() => openTool(toolKey)}
                            className="px-2.5 py-1 rounded-md bg-opex-bg hover:bg-opex-orange text-opex-dark hover:text-white border border-slate-200 font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                          >
                            {toolKey}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt) => {
                        const isSelected = chosenScore === opt.score;
                        return (
                          <button
                            key={opt.score}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))
                            }
                            aria-pressed={isSelected}
                            className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'bg-opex-orange-soft border-opex-orange text-opex-dark font-semibold ring-1 ring-opex-orange'
                                : 'bg-opex-bg/70 border-slate-200 text-slate-700 hover:border-opex-orange hover:bg-white'
                            }`}
                          >
                            <span className="text-xs sm:text-sm leading-relaxed">
                              {opt.label[lang]}
                            </span>
                            <span
                              className={`shrink-0 w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center tabular-nums ${
                                isSelected
                                  ? 'bg-opex-orange text-white'
                                  : 'bg-white border border-slate-300 text-slate-500'
                              }`}
                            >
                              {opt.score}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </article>
                );
              })}

              {/* Bottom Axis Navigation */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeAxisIdx === 0}
                  onClick={() => {
                    setActiveAxisIdx((prev) => Math.max(0, prev - 1));
                    scrollToAxisStart();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-opex-bg hover:bg-slate-200 disabled:opacity-40 text-opex-dark font-mono text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isFr ? 'Axe Précédent' : 'Eixo Anterior'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('results');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-opex-dark hover:bg-slate-800 text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                >
                  <BarChart3 className="w-4 h-4 text-opex-orange-glow" />
                  <span>
                    {isFr
                      ? `Voir Radar & Plan (${answeredCount}/30)`
                      : `Ver Radar & Plano (${answeredCount}/30)`}
                  </span>
                </button>

                {activeAxisIdx < 5 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveAxisIdx((prev) => Math.min(5, prev + 1));
                      scrollToAxisStart();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>{isFr ? 'Axe Suivant' : 'Eixo Seguinte'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('results');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>{isFr ? 'Finaliser & Voir Radar' : 'Concluir & Ver Radar'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </section>
          </div>
        )}

        {/* -----------------------------------------------------------------
             VIEW 3: RADAR DE 6 EIXOS & PLANO DE AÇÃO (3 HORIZONTES)
        ------------------------------------------------------------------ */}
        {activeTab === 'results' && (
          <div className="space-y-6">
            {/* Top Summary & Export Bar */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-opex-orange">
                    {isFr
                      ? 'SYNTHÈSE EXÉCUTIVE · BENCHMARK INDUSTRIE 3.50'
                      : 'SÍNTESE EXECUTIVA · BENCHMARK INDÚSTRIA 3.50'}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-opex-dark mt-0.5">
                    {isFr
                      ? 'Radar 6 Axes & Feuille de Route Gemba-First'
                      : 'Radar 6 Eixos & Roteiro Gemba-First'}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2 no-print">
                  <button
                    type="button"
                    onClick={copyExecutiveReport}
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
                          ? 'Copier Synthèse'
                          : 'Copiar Relatório'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportPdf}
                    disabled={isExportingPdf}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-opex-dark hover:bg-slate-800 disabled:opacity-75 text-white font-mono text-xs font-bold cursor-pointer transition-colors"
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
                    onClick={() => onNavigate('home', 'diagnostico', prefillDiagnosticNotes)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-mono text-xs font-bold cursor-pointer"
                  >
                    <span>
                      {isFr ? 'Planifier Diagnostic Gratuit' : 'Agendar Diagnóstico Gratuito'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {answeredCount === 0 && (
                <div className="p-4 rounded-xl bg-opex-orange-soft border border-opex-orange/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-opex-dark">
                    {isFr
                      ? 'Aucune question encore renseignée : répondez au questionnaire (30Q) ou chargez la simulation exemple pour visualiser un profil complet.'
                      : 'Nenhuma pergunta respondida ainda: responda ao questionário (30P) ou carregue a simulação exemplo para visualizar um perfil completo.'}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveTab('assessment')}
                      className="px-3 py-1.5 rounded-lg bg-opex-dark text-white font-mono text-xs font-bold cursor-pointer"
                    >
                      {isFr ? 'Questionnaire' : 'Questionário'}
                    </button>
                    <button
                      type="button"
                      onClick={() => loadSampleDiagnostic('results')}
                      className="px-3 py-1.5 rounded-lg bg-opex-orange text-white font-mono text-xs font-bold cursor-pointer"
                    >
                      {isFr ? 'Charger Exemple' : 'Carregar Exemplo'}
                    </button>
                  </div>
                </div>
              )}

              {/* Top KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-opex-dark text-white">
                  <p className="font-mono text-[11px] uppercase text-slate-400">
                    {isFr ? 'Indice Global Lean' : 'Índice Global Lean'}
                  </p>
                  <p className="font-mono text-3xl font-bold text-opex-orange-glow mt-1 tabular-nums">
                    {scoreStr} <span className="text-sm text-slate-300">/ 5.00</span>
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-opex-bg border border-slate-200">
                  <p className="font-mono text-[11px] uppercase text-slate-500">
                    {isFr ? 'Niveau de Maturité' : 'Nível de Maturidade'}
                  </p>
                  <p className="font-display font-extrabold text-base sm:text-lg text-opex-dark mt-1">
                    {currentMaturity.shortTag[lang]}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 mt-0.5">
                    {currentMaturity.range}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-opex-bg border border-slate-200">
                  <p className="font-mono text-[11px] uppercase text-slate-500">
                    {isFr ? 'Écart vs Benchmark (3.50)' : 'Desvio vs Benchmark (3.50)'}
                  </p>
                  <p
                    className={`font-mono text-2xl font-bold mt-1 tabular-nums ${
                      benchmarkDelta >= 0 ? 'text-opex-dark' : 'text-opex-orange'
                    }`}
                  >
                    {benchmarkDelta >= 0 ? '+' : ''}
                    {benchmarkDelta.toFixed(2)} pts
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-opex-bg border border-slate-200">
                  <p className="font-mono text-[11px] uppercase text-slate-500">
                    {isFr ? 'Complétude Audit' : 'Progresso Auditoria'}
                  </p>
                  <p className="font-mono text-2xl font-bold text-opex-dark mt-1 tabular-nums">
                    {answeredCount} / 30
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 mt-0.5 tabular-nums">
                    {progressPct}% {isFr ? 'complété' : 'concluído'}
                  </p>
                </div>
              </div>

              {/* Save Snapshot Bar */}
              <div className="p-4 rounded-xl bg-opex-dark text-white flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 no-print">
                <p className="text-xs sm:text-sm text-slate-200">
                  <span className="font-mono font-bold text-opex-orange-glow mr-2">
                    {isFr ? 'JALON TEMPOREL :' : 'REGISTO TEMPORAL:'}
                  </span>
                  {isFr
                    ? 'Enregistrez cette évaluation dans votre courbe d’évolution (Before vs. After).'
                    : 'Guarde esta avaliação com data para acompanhar a evolução (Before vs. After).'}
                </p>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                  <input
                    type="date"
                    aria-label={isFr ? 'Date du jalon' : 'Data do marco'}
                    value={snapshotDate}
                    onChange={(e) => setSnapshotDate(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white font-mono text-xs focus:border-opex-orange focus:outline-none"
                  />
                  <input
                    type="text"
                    value={snapshotLabel}
                    onChange={(e) => setSnapshotLabel(e.target.value)}
                    placeholder={isFr ? 'Ex : Audit T1, Post-5S...' : 'Ex: Auditoria T1, Pós-5S...'}
                    className="w-full sm:w-48 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs placeholder-slate-400 focus:border-opex-orange focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={saveSnapshot}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-mono text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Enregistrer' : 'Guardar'}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* 6-Axis Radar + Per-Axis Score Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: 6-Axis Hexagonal SVG Radar */}
              <section className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <h3 className="font-display font-extrabold text-lg text-opex-dark">
                    {isFr ? 'Radar de Maturité (6 Axes)' : 'Radar de Maturidade (6 Eixos)'}
                  </h3>
                  <button
                    type="button"
                    aria-pressed={showBaselineOverlay}
                    onClick={() => setShowBaselineOverlay((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer no-print ${
                      showBaselineOverlay
                        ? 'bg-opex-dark text-white border-opex-dark'
                        : 'bg-opex-bg text-slate-700 border-slate-200'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Comparer Initial' : 'Comparar Inicial'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 text-opex-dark font-bold">
                    <span className="w-3 h-3 rounded-xs bg-opex-orange/30 border-2 border-opex-orange" />
                    <span>{isFr ? 'Votre Score' : 'O Seu Perfil'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-600">
                    <span className="w-3 h-3 rounded-xs border-2 border-dashed border-slate-500" />
                    <span>Benchmark (3.50)</span>
                  </span>
                  {showBaselineOverlay && baselineSnap && (
                    <span className="inline-flex items-center gap-1.5 text-opex-dark">
                      <span className="w-3 h-3 rounded-xs border-2 border-dotted border-opex-dark" />
                      <span>{isFr ? baselineSnap.labelFr : baselineSnap.labelPt}</span>
                    </span>
                  )}
                </div>

                <div className="flex justify-center">
                  <svg
                    viewBox="0 0 380 340"
                    className="w-full max-w-[380px] h-auto overflow-visible"
                    role="img"
                    aria-label={
                      isFr
                        ? 'Radar hexagonal de maturité Lean sur 6 axes'
                        : 'Radar hexagonal de maturidade Lean em 6 eixos'
                    }
                  >
                    {radarGeometry.gridPolygons.map((g) => (
                      <polygon
                        key={g.lvl}
                        points={g.pts}
                        fill="none"
                        stroke={g.lvl === 5 ? 'var(--opex-slate-400)' : 'var(--opex-slate-300)'}
                        strokeWidth="1"
                      />
                    ))}

                    {radarGeometry.axes.map((ax, i) => (
                      <g key={i}>
                        <line
                          x1={radarGeometry.cx}
                          y1={radarGeometry.cy}
                          x2={ax.xEnd}
                          y2={ax.yEnd}
                          stroke="var(--opex-slate-300)"
                          strokeWidth="1"
                        />
                        <text
                          x={ax.lx}
                          y={ax.ly + 4}
                          textAnchor={ax.anchor}
                          fill="var(--opex-dark)"
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="9.5"
                          fontWeight="700"
                        >
                          {ax.shortLabel}
                        </text>
                      </g>
                    ))}

                    {/* Benchmark 3.50 Polygon */}
                    <polygon
                      points={radarGeometry.benchmarkPoly}
                      fill="var(--opex-muted)"
                      fillOpacity="0.08"
                      stroke="var(--opex-muted)"
                      strokeWidth="1.5"
                      strokeDasharray="5 3"
                    />

                    {/* Baseline History Overlay */}
                    {showBaselineOverlay && baselineSnap && (
                      <polygon
                        points={radarGeometry.baselinePoly}
                        fill="var(--opex-dark)"
                        fillOpacity="0.08"
                        stroke="var(--opex-dark)"
                        strokeWidth="1.5"
                        strokeDasharray="2 3"
                      />
                    )}

                    {/* Current Score Polygon */}
                    <polygon
                      points={radarGeometry.currentPoly}
                      fill="var(--opex-orange)"
                      fillOpacity="0.24"
                      stroke="var(--opex-orange)"
                      strokeWidth="2.5"
                    />

                    {radarGeometry.axes.map((ax, i) => (
                      <circle
                        key={i}
                        cx={ax.vx}
                        cy={ax.vy}
                        r="4.5"
                        fill="var(--opex-orange)"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                    ))}
                  </svg>
                </div>

                {/* 6 Axis Mini Bars */}
                <div className="space-y-2.5 pt-2 border-t border-slate-200">
                  {axisStats.map((st, idx) => (
                    <button
                      key={st.axis.id}
                      type="button"
                      onClick={() => {
                        setActiveAxisIdx(idx);
                        setActiveTab('assessment');
                        scrollToAxisStart();
                      }}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-opex-bg transition-colors cursor-pointer space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-bold text-opex-dark">
                          {st.axis.shortLabel[lang]}
                        </span>
                        <span className="tabular-nums font-bold text-opex-orange">
                          {st.score.toFixed(2)} / 5.00
                        </span>
                      </div>
                      <div className="relative h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-opex-orange"
                          style={{ width: `${(st.score / 5) * 100}%` }}
                        />
                        <div
                          className="absolute top-0 bottom-0 w-0.5 bg-opex-dark"
                          style={{ left: `${(INDUSTRY_BENCHMARK / 5) * 100}%` }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Right: Automated 3-Horizon Action Plan (0-30, 30-90, 90+ days) */}
              <section className="lg:col-span-6 space-y-4">
                {(
                  [
                    {
                      key: '0-30' as HorizonKey,
                      title: isFr
                        ? 'Horizon 0 – 30 Jours · Stabilisation Immédiate'
                        : 'Horizonte 0 – 30 Dias · Estabilização Imediata',
                      dark: true,
                    },
                    {
                      key: '30-90' as HorizonKey,
                      title: isFr
                        ? 'Horizon 30 – 90 Jours · Flux Tiré, SMED & Qualité'
                        : 'Horizonte 30 – 90 Dias · Fluxo Puxado, SMED & Qualidade',
                      dark: false,
                    },
                    {
                      key: '90+' as HorizonKey,
                      title: isFr
                        ? 'Horizon 90+ Jours · Autonomie & Impact P&L'
                        : 'Horizonte 90+ Dias · Autonomia & Impacto P&L',
                      dark: false,
                    },
                  ] as const
                ).map((bucket) => {
                  const items = prioritizedActionsByHorizon[bucket.key];
                  return (
                    <div
                      key={bucket.key}
                      className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${
                        bucket.dark
                          ? 'bg-opex-dark text-white border-slate-800'
                          : 'bg-white text-opex-dark border-slate-200'
                      }`}
                    >
                      <div
                        className={`flex items-center justify-between pb-2.5 border-b ${
                          bucket.dark ? 'border-slate-800' : 'border-slate-200'
                        }`}
                      >
                        <h3 className="font-display font-bold text-sm sm:text-base">
                          {bucket.title}
                        </h3>
                        <span className="font-mono text-xs font-bold text-opex-orange">
                          {bucket.key}
                          {isFr ? 'j' : 'd'}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {items.map((item) => (
                          <div
                            key={item.question.id}
                            className={`p-3.5 rounded-xl border space-y-2 ${
                              bucket.dark
                                ? 'bg-slate-900 border-slate-800'
                                : 'bg-opex-bg border-slate-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-semibold text-xs sm:text-sm">
                                <span className="font-mono text-opex-orange mr-1.5">
                                  {item.question.code}
                                </span>
                                {item.question.title[lang]}
                              </p>
                              <span className="font-mono text-xs font-bold text-opex-orange-glow tabular-nums shrink-0">
                                {item.isAnswered ? `${item.score}/5` : isFr ? 'À évaluer' : 'Por avaliar'}
                              </span>
                            </div>
                            <p
                              className={`text-xs leading-relaxed ${
                                bucket.dark ? 'text-slate-300' : 'text-slate-600'
                              }`}
                            >
                              {item.question.actionHint[lang]}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {item.question.tools.map((toolKey) => (
                                <button
                                  key={toolKey}
                                  type="button"
                                  onClick={() => openTool(toolKey)}
                                  className={`px-2 py-0.5 rounded font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
                                    bucket.dark
                                      ? 'bg-opex-dark hover:bg-opex-orange text-slate-200 border-slate-700'
                                      : 'bg-white hover:bg-opex-orange text-opex-dark hover:text-white border-slate-200'
                                  }`}
                                >
                                  {toolKey}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}

                {/* Share Strip */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-3 no-print">
                  <p className="text-xs sm:text-sm font-medium text-slate-700">
                    {isFr
                      ? 'Partagez ce diagnostic ou planifiez un créneau avec Armandino Seixas :'
                      : 'Partilhe este diagnóstico ou agende diretamente com Armandino Seixas:'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={CALENDAR_CONTACT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-mono text-xs font-bold transition-colors"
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
                      href={mailHref}
                      className="px-3.5 py-2 rounded-lg bg-opex-dark hover:bg-slate-800 text-white font-mono text-xs font-semibold transition-colors"
                    >
                      Email
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
             VIEW 4: EVOLUÇÃO TEMPORAL & BEFORE VS AFTER
        ------------------------------------------------------------------ */}
        {activeTab === 'evolution' && (
          <div className="space-y-6">
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-slate-200 pb-4 gap-4">
                <div>
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-opex-orange">
                    {isFr
                      ? 'COURBE DE PROGRESSION & COMPARAISON BEFORE VS AFTER'
                      : 'CURVA DE PROGRESSO & COMPARAÇÃO BEFORE VS. AFTER'}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-opex-dark mt-0.5">
                    {isFr
                      ? 'Suivi Temporel des 6 Axes (Échelle 1.00 – 5.00)'
                      : 'Evolução Temporal dos 6 Eixos (Escala 1.00 – 5.00)'}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2 no-print">
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportJson}
                    className="sr-only"
                    aria-label={isFr ? 'Importer JSON' : 'Importar JSON'}
                  />
                  <button
                    type="button"
                    onClick={exportJson}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-opex-dark hover:bg-slate-800 text-white font-mono text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-opex-bg hover:bg-slate-200 text-opex-dark border border-slate-200 font-mono text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Import JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetHistoryToDemo}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-opex-orange-soft hover:bg-opex-orange-soft-strong text-opex-orange border border-opex-orange/30 font-mono text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Démo J0→J90' : 'Demo D0→D90'}</span>
                  </button>
                </div>
              </div>

              {/* SVG Line Chart */}
              <div className="rounded-2xl bg-opex-bg border border-slate-200 p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-bold text-opex-dark">
                    {isFr
                      ? 'Cliquez sur un point pour détailler les scores des 6 axes'
                      : 'Clique num ponto para detalhar a pontuação dos 6 eixos'}
                  </span>
                  <span className="text-opex-orange font-semibold">
                    --- Benchmark {INDUSTRY_BENCHMARK.toFixed(2)}
                  </span>
                </div>

                <svg
                  viewBox={`0 0 ${evolutionGeometry.w} ${evolutionGeometry.h}`}
                  className="w-full h-auto"
                  role="img"
                  aria-label={
                    isFr
                      ? 'Courbe d’évolution temporelle de la maturité Lean'
                      : 'Gráfico de evolução temporal da maturidade Lean'
                  }
                >
                  {evolutionGeometry.gridLevels.map((g) => (
                    <g key={g.val}>
                      <line
                        x1={evolutionGeometry.padL}
                        y1={g.y}
                        x2={evolutionGeometry.w - evolutionGeometry.padR}
                        y2={g.y}
                        stroke={g.isBenchmark ? 'var(--opex-orange)' : 'var(--opex-slate-300)'}
                        strokeWidth={g.isBenchmark ? '1.5' : '1'}
                        strokeDasharray={g.isBenchmark ? '5 3' : undefined}
                      />
                      <text
                        x={evolutionGeometry.padL - 8}
                        y={g.y + 3.5}
                        textAnchor="end"
                        fill={g.isBenchmark ? 'var(--opex-orange)' : 'var(--opex-muted)'}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10"
                        fontWeight={g.isBenchmark ? '700' : '500'}
                      >
                        {g.val.toFixed(1)}
                      </text>
                    </g>
                  ))}

                  {evolutionGeometry.areaPath && (
                    <path d={evolutionGeometry.areaPath} fill="var(--opex-orange)" fillOpacity="0.12" />
                  )}

                  {evolutionGeometry.points.length > 1 && (
                    <polyline
                      points={evolutionGeometry.polyline}
                      fill="none"
                      stroke="var(--opex-orange)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}

                  {evolutionGeometry.points.map((pt) => {
                    const isSelected = activeEvoPointIdx === pt.idx;
                    return (
                      <g
                        key={pt.snap.id}
                        onClick={() => setActiveEvoPointIdx(pt.idx)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 7 : 5.5}
                          fill={isSelected ? 'var(--opex-dark)' : 'var(--opex-orange)'}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <text
                          x={pt.x}
                          y={pt.y - 11}
                          textAnchor="middle"
                          fill="var(--opex-dark)"
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="10.5"
                          fontWeight="800"
                        >
                          {pt.avg.toFixed(2)}
                        </text>
                        <text
                          x={pt.x}
                          y={evolutionGeometry.h - 14}
                          textAnchor="middle"
                          fill="var(--opex-slate-700)"
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="9.5"
                        >
                          {pt.snap.date}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {activeEvoPoint && (
                  <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-bold text-opex-orange tabular-nums">
                        {activeEvoPoint.snap.date} · {activeEvoPoint.avg.toFixed(2)} / 5.00
                      </p>
                      <p className="font-semibold text-sm text-opex-dark">
                        {isFr ? activeEvoPoint.snap.labelFr : activeEvoPoint.snap.labelPt}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 font-mono text-xs tabular-nums">
                      {activeEvoPoint.snap.axisScores.map((sc, i) => (
                        <span key={i} className="px-2 py-1 rounded bg-opex-bg border border-slate-200">
                          {diagnosticAxesMeta[i].id}: <strong>{sc.toFixed(2)}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Before vs After Table + Milestones */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Before vs After Matrix */}
                <div className="lg:col-span-7 rounded-xl border border-slate-200 overflow-hidden">
                  <div className="bg-opex-dark text-white px-4 py-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                      {isFr ? 'Comparatif Before vs. After (6 Axes)' : 'Comparativo Before vs. After (6 Eixos)'}
                    </span>
                    <div className="flex items-center gap-2">
                      <label htmlFor="baseline-sel" className="text-[11px] font-mono text-slate-300">
                        {isFr ? 'Base :' : 'Base:'}
                      </label>
                      <select
                        id="baseline-sel"
                        value={safeBaselineIdx}
                        onChange={(e) => setSelectedBaselineIdx(parseInt(e.target.value, 10))}
                        className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs font-mono text-white focus:outline-none"
                      >
                        {history.map((h, idx) => (
                          <option key={h.id} value={idx}>
                            {h.date} · {isFr ? h.labelFr : h.labelPt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-opex-bg border-b border-slate-200 font-mono text-[11px] uppercase text-slate-500">
                          <th className="py-2.5 px-4">{isFr ? 'Axe' : 'Eixo'}</th>
                          <th className="py-2.5 px-3 text-right">Before</th>
                          <th className="py-2.5 px-3 text-right">
                            {isFr ? 'Actuel' : 'Atual'}
                          </th>
                          <th className="py-2.5 px-4 text-right">Delta</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                        {axisStats.map((st, idx) => {
                          const baseVal = baselineSnap?.axisScores[idx] ?? 2.0;
                          const delta = st.score - baseVal;
                          return (
                            <tr key={st.axis.id} className="hover:bg-opex-bg/60">
                              <td className="py-2.5 px-4 font-semibold text-opex-dark">
                                {st.axis.shortLabel[lang]}
                              </td>
                              <td className="py-2.5 px-3 text-right font-mono text-slate-600 tabular-nums">
                                {baseVal.toFixed(2)}
                              </td>
                              <td className="py-2.5 px-3 text-right font-mono font-bold text-opex-dark tabular-nums">
                                {st.score.toFixed(2)}
                              </td>
                              <td
                                className={`py-2.5 px-4 text-right font-mono font-bold tabular-nums ${
                                  delta >= 0 ? 'text-opex-dark' : 'text-opex-orange'
                                }`}
                              >
                                {delta >= 0 ? '+' : ''}
                                {delta.toFixed(2)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Saved Snapshots List */}
                <div className="lg:col-span-5 space-y-2.5">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    {isFr ? 'Jalons Enregistrés' : 'Marcos Registados'} ({history.length})
                  </p>
                  <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                    {history.map((snap) => {
                      const avg = calcAxisAverage(snap.axisScores);
                      return (
                        <div
                          key={snap.id}
                          className="p-3.5 rounded-xl bg-opex-bg border border-slate-200 flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="font-mono text-xs font-bold text-opex-orange tabular-nums">
                              {snap.date} · {avg.toFixed(2)} / 5.00
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-opex-dark">
                              {isFr ? snap.labelFr : snap.labelPt}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteSnapshot(snap.id)}
                            aria-label={isFr ? 'Supprimer jalon' : 'Remover marco'}
                            className="p-2 rounded-lg text-slate-400 hover:text-opex-orange hover:bg-white transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Technical Tool Drawer / Modal */}
      {drawerTool && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-tool-title"
          onClick={() => setDrawerTool(null)}
          className="fixed inset-0 z-50 bg-opex-dark/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
        >
          <div
            ref={drawerModalRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-xl max-h-[92dvh] flex flex-col rounded-2xl border border-slate-200 shadow-2xl overflow-hidden focus:outline-none"
          >
            <div className="bg-opex-dark text-white px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-4 border-b border-slate-800 shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-xs text-opex-orange-glow font-semibold uppercase tracking-wider">
                  {drawerTool.principleTag[lang]}
                </p>
                <h3
                  id="drawer-tool-title"
                  className="font-display font-extrabold text-lg sm:text-xl text-white mt-1 leading-snug"
                >
                  {typeof drawerTool.title === 'string' ? drawerTool.title : drawerTool.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerTool(null)}
                aria-label={isFr ? 'Fermer' : 'Fechar'}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-4 text-sm text-slate-600">
              <div className="p-4 rounded-xl bg-opex-bg border border-slate-200">
                <p className="font-mono text-xs font-bold text-opex-dark uppercase mb-1">
                  {isFr ? 'Qu’est-ce que c’est' : 'O que é'}
                </p>
                <p className="leading-relaxed">{drawerTool.content[lang].what}</p>
              </div>
              <div className="p-4 rounded-xl bg-opex-bg border border-slate-200">
                <p className="font-mono text-xs font-bold text-opex-dark uppercase mb-1">
                  {isFr ? 'Quand l’appliquer' : 'Quando aplicar'}
                </p>
                <p className="leading-relaxed">{drawerTool.content[lang].when}</p>
              </div>
              <div className="p-4 rounded-xl bg-opex-dark text-white">
                <p className="font-mono text-xs font-bold text-opex-orange-glow uppercase mb-1">
                  {isFr ? 'Exemple & Impact sur le Gemba' : 'Exemplo & Impacto no Gemba'}
                </p>
                <p className="text-slate-200 leading-relaxed">{drawerTool.content[lang].impact}</p>
              </div>
            </div>

            <div className="bg-opex-bg px-5 py-3.5 sm:px-6 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setDrawerTool(null);
                  onNavigate('home', 'diagnostico');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-opex-orange hover:underline cursor-pointer text-left"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>{isFr ? 'Déployer sur le terrain →' : 'Implementar no terreno →'}</span>
              </button>
              <button
                type="button"
                onClick={() => setDrawerTool(null)}
                className="px-4 py-2 rounded-lg bg-opex-dark hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                {isFr ? 'Fermer' : 'Fechar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {catalogOpen && (
        <Suspense fallback={null}>
          <ToolsCatalogModal
            open={catalogOpen}
            lang={lang}
            onChangeLang={onChangeLang}
            onClose={() => setCatalogOpen(false)}
            onDeployTool={(toolTitle) => {
              setCatalogOpen(false);
              const note = isFr
                ? `[Outil ciblé : ${toolTitle}]`
                : `[Ferramenta selecionada: ${toolTitle}]`;
              onNavigate('home', 'diagnostico', note);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
