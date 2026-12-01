import { useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  ListChecks,
  X,
} from 'lucide-react';
import { Language } from '../types';
import { FicheTerrain, ficheCategoryMeta } from '../data/fiches73';
import { useModalA11y } from '../utils/useModalA11y';
import { FicheIllustration } from './FicheIllustration';
import { FicheSimulator } from './FicheSimulator';

interface FicheDetailModalProps {
  fiche: FicheTerrain | null;
  lang: Language;
  onChangeLang?: (lang: Language) => void;
  onClose: () => void;
  onStep?: (delta: number) => void;
  onDeployFiche?: (ficheTitle: string) => void;
  currentPosition?: { index: number; total: number } | null;
}

export function FicheDetailModal({
  fiche,
  lang,
  onChangeLang,
  onClose,
  onStep,
  onDeployFiche,
  currentPosition,
}: FicheDetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);

  useModalA11y(fiche !== null, modalRef, onClose);

  if (!fiche) return null;

  const isFr = lang === 'fr';
  const catMeta = ficheCategoryMeta[fiche.cat];
  const paddedId = String(fiche.id).padStart(2, '0');

  const handleStepClick = (delta: number) => {
    if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0;
    onStep?.(delta);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fiche-detail-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-opex-dark/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[92dvh] flex flex-col border border-slate-200 shadow-2xl overflow-hidden focus:outline-none"
      >
        {/* Modal Header (OpEx Lean Charcoal + Orange Accent Bar) */}
        <div className="bg-opex-dark text-white px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-4 border-b border-slate-800 shrink-0">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: catMeta.accent }}
              />
              <span className="text-opex-orange-glow">#{paddedId}</span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="text-slate-300">{fiche.catName}</span>
            </div>
            <h3
              id="fiche-detail-modal-title"
              className="font-display font-extrabold text-lg sm:text-2xl text-white leading-snug"
            >
              {fiche.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {onChangeLang && (
              <div
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-900 border border-slate-700"
                role="group"
                aria-label={isFr ? 'Langue' : 'Idioma'}
              >
                <button
                  type="button"
                  onClick={() => onChangeLang('pt')}
                  className={`px-2 py-1 text-[11px] font-mono font-semibold rounded cursor-pointer transition-colors ${
                    lang === 'pt' ? 'bg-opex-orange text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  PT
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('fr')}
                  className={`px-2 py-1 text-[11px] font-mono font-semibold rounded cursor-pointer transition-colors ${
                    lang === 'fr' ? 'bg-opex-orange text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  FR
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={isFr ? 'Fermer' : 'Fechar'}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div
          ref={bodyScrollRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-6 bg-white"
        >
          {/* Top Illustration + Key Definition Grid */}
          <div className="grid sm:grid-cols-12 gap-5 items-stretch">
            <div className="sm:col-span-5 rounded-xl overflow-hidden border border-slate-200 aspect-[5/3] sm:aspect-auto">
              <FicheIllustration
                ficheId={fiche.id}
                category={fiche.cat}
                title={fiche.title}
                size="modal"
                className="w-full h-full"
              />
            </div>

            <div className="sm:col-span-7 rounded-xl bg-opex-orange-soft/80 border border-opex-orange/25 p-5 flex flex-col justify-center space-y-2">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-opex-orange flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 shrink-0" />
                <span>{isFr ? 'Définition Clé' : 'Definição-Chave'}</span>
              </h4>
              <p className="text-sm sm:text-[15px] text-opex-dark leading-relaxed font-medium">
                {fiche.definition}
              </p>
            </div>
          </div>

          {/* Operational Detail & Numbered Steps */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-opex-dark flex items-center gap-1.5">
              <ListChecks className="w-4 h-4 text-opex-orange shrink-0" />
              <span>
                {isFr
                  ? 'Détail Opérationnel, Règles & Composantes'
                  : 'Detalhe Operacional, Regras & Componentes'}
              </span>
            </h4>
            <div className="bg-opex-bg border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
              {fiche.functioning.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-opex-dark">
                  <span className="font-mono font-bold text-[11px] bg-opex-orange text-white w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed whitespace-pre-line">{step.replace(/^\d+\.\s*/, '')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Field Simulator (for Takt Time, TRS/OEE, Kanban, Safety Stock, TCO) */}
          <FicheSimulator ficheId={fiche.id} lang={lang} />

          {/* Concrete Field Example & Calculation */}
          {fiche.example && (
            <div className="bg-opex-dark text-white rounded-xl border border-slate-800 p-5 space-y-2">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-opex-orange-glow flex items-center gap-1.5">
                <Calculator className="w-4 h-4 shrink-0" />
                <span>
                  {isFr ? 'Exemple Concret & Calcul Terrain' : 'Exemplo Concreto & Cálculo de Terreno'}
                </span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed whitespace-pre-line">
                {fiche.example}
              </p>
            </div>
          )}

          {/* Operational Benefits */}
          {fiche.benefits.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-opex-dark flex items-center gap-1.5">
                <Check className="w-4 h-4 text-opex-orange shrink-0" />
                <span>{isFr ? 'Bénéfices Opérationnels' : 'Benefícios Operacionais'}</span>
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {fiche.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2.5 bg-opex-bg border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-medium text-opex-dark"
                  >
                    <Check className="w-4 h-4 text-opex-orange shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Reference Books in Original Language */}
          {fiche.resources && fiche.resources.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-opex-dark flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-opex-orange shrink-0" />
                <span>
                  {isFr
                    ? 'Pour Aller Plus Loin — Ouvrages en Langue Originale'
                    : 'Para Saber Mais — Obras em Língua Original'}
                </span>
              </h4>
              <div className="space-y-2.5">
                {fiche.resources.map((res) => (
                  <div
                    key={res.book}
                    className="bg-opex-bg/70 border border-slate-200 rounded-xl p-3.5 space-y-1"
                  >
                    <p className="text-xs sm:text-sm font-bold text-opex-dark">
                      <span className="text-opex-orange">{res.book}</span>
                      <span className="text-slate-400 mx-1.5" aria-hidden="true">—</span>
                      <span className="font-semibold text-slate-700">{res.author}</span>
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">{res.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-5 py-3.5 sm:px-6 bg-opex-bg border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          {onStep ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStepClick(-1)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-opex-dark transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isFr ? 'Précédente' : 'Anterior'}</span>
              </button>
              {currentPosition && (
                <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums px-1">
                  {currentPosition.index + 1} / {currentPosition.total}
                </span>
              )}
              <button
                type="button"
                onClick={() => handleStepClick(1)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-opex-dark transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{isFr ? 'Suivante' : 'Seguinte'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <span className="font-mono text-xs font-semibold text-slate-500">
              OpEx Lean · #opexlean #gemba
            </span>
          )}

          {onDeployFiche ? (
            <button
              type="button"
              onClick={() => onDeployFiche(`#${paddedId} ${fiche.title}`)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {isFr ? 'Déployer cette fiche sur mon site' : 'Implementar esta ficha na minha unidade'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-opex-dark hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
            >
              {isFr ? 'Fermer' : 'Fechar'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
