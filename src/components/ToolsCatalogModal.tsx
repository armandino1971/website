import { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  Images,
  LayoutList,
  ListChecks,
  Search,
  X,
} from 'lucide-react';
import { Language } from '../types';
import { useModalA11y } from '../utils/useModalA11y';
import {
  FicheCategory,
  FicheTerrain,
  ficheCategoryMeta,
  ficheCategoryOrder,
  fichesByLang,
} from '../data/fiches73';
import { FicheIllustration } from './FicheIllustration';
import { FicheSimulator, hasFicheSimulator } from './FicheSimulator';

interface ToolsCatalogModalProps {
  open: boolean;
  lang: Language;
  onChangeLang?: (lang: Language) => void;
  onClose: () => void;
  onDeployTool: (toolTitle: string) => void;
}

type FilterCategory = 'all' | FicheCategory;

export function ToolsCatalogModal({
  open,
  lang,
  onChangeLang,
  onClose,
  onDeployTool,
}: ToolsCatalogModalProps) {
  const isFr = lang === 'fr';
  const modalRef = useRef<HTMLDivElement>(null);
  const detailScrollRef = useRef<HTMLDivElement>(null);

  const allFiches = fichesByLang[lang];
  const [category, setCategory] = useState<FilterCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<number>(allFiches[0]?.id ?? 1);
  const [mobileView, setMobileView] = useState<'list' | 'detail'>('list');
  const [catalogMode, setCatalogMode] = useState<'split' | 'gallery'>('split');

  useModalA11y(open, modalRef, onClose);

  const filteredFiches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allFiches.filter((item) => {
      if (category !== 'all' && item.cat !== category) return false;
      if (!q) return true;
      const hay = [
        String(item.id),
        item.title,
        item.catName,
        item.definition,
        item.example,
        ...item.functioning,
        ...item.benefits,
        ...(item.resources || []).map((r) => `${r.book} ${r.author}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allFiches, category, query]);

  const activeDetail: FicheTerrain | null =
    filteredFiches.find((f) => f.id === selectedId) ?? filteredFiches[0] ?? null;

  const activeIndex = activeDetail
    ? filteredFiches.findIndex((f) => f.id === activeDetail.id)
    : -1;

  const handleSelectFiche = (fiche: FicheTerrain) => {
    setSelectedId(fiche.id);
    setMobileView('detail');
    if (detailScrollRef.current) {
      detailScrollRef.current.scrollTop = 0;
    }
  };

  const handleStepFiche = (delta: number) => {
    if (filteredFiches.length === 0) return;
    const base = activeIndex >= 0 ? activeIndex : 0;
    const nextIdx = (base + delta + filteredFiches.length) % filteredFiches.length;
    const next = filteredFiches[nextIdx];
    if (next) {
      setSelectedId(next.id);
      if (detailScrollRef.current) {
        detailScrollRef.current.scrollTop = 0;
      }
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-73-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-opex-dark/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-6xl w-full h-[94dvh] sm:h-[90vh] flex flex-col border border-slate-200 shadow-2xl overflow-hidden focus:outline-none"
      >
        {/* Modal Header */}
        <div className="bg-opex-dark text-white px-4 py-3.5 sm:px-6 sm:py-5 flex items-start justify-between gap-3 border-b border-slate-700/80 shrink-0">
          <div className="min-w-0">
            <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-opex-orange-glow">
              {isFr
                ? 'Référentiel OpEx Lean · 73 Fiches Terrain Illustrées'
                : 'Referencial OpEx Lean · 73 Fichas de Terreno Ilustradas'}
            </p>
            <h3
              id="catalog-73-title"
              className="font-display font-extrabold text-lg sm:text-2xl text-white mt-0.5 sm:mt-1 leading-tight"
            >
              {isFr
                ? 'Les 73 Fiches Terrain : Méthodes, Calculs & Références'
                : 'As 73 Fichas de Terreno: Métodos, Cálculos & Referências'}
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
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/70 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div
          className={`${
            mobileView === 'detail' ? 'hidden lg:block' : 'block'
          } bg-opex-bg border-b border-slate-200 px-4 py-3 sm:px-5 sm:py-4 space-y-2.5 sm:space-y-3 shrink-0`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
            <div className="relative flex-1 sm:max-w-lg">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setMobileView('list');
                }}
                placeholder={
                  isFr
                    ? 'Rechercher une fiche, un outil (5S, SMED, AIC...), un calcul (Takt, TRS, TCO...) ou un auteur...'
                    : 'Pesquisar ficha, ferramenta (5S, SMED, AIC...), cálculo (Takt, OEE, TCO...) ou autor...'
                }
                className="w-full pl-9 pr-8 py-2 rounded-lg bg-white border border-slate-300 text-xs sm:text-sm text-opex-dark placeholder-slate-400 focus:outline-none focus:border-opex-orange"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={isFr ? 'Effacer' : 'Limpar'}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-opex-dark cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex items-center p-1 rounded-lg bg-white border border-slate-200"
                role="group"
                aria-label={isFr ? 'Mode catalogue' : 'Modo catálogo'}
              >
                <button
                  type="button"
                  onClick={() => setCatalogMode('split')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                    catalogMode === 'split'
                      ? 'bg-opex-dark text-white'
                      : 'text-slate-600 hover:text-opex-dark'
                  }`}
                >
                  <LayoutList className="w-3.5 h-3.5" />
                  <span>{isFr ? 'Index + Fiche' : 'Índice + Ficha'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogMode('gallery')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                    catalogMode === 'gallery'
                      ? 'bg-opex-orange text-white'
                      : 'text-slate-600 hover:text-opex-dark'
                  }`}
                >
                  <Images className="w-3.5 h-3.5" />
                  <span>{isFr ? 'Galerie Visuelle' : 'Galeria Visual'}</span>
                </button>
              </div>
              <span className="font-mono text-[11px] sm:text-xs font-semibold text-opex-dark tabular-nums">
                {filteredFiches.length} / {allFiches.length}{' '}
                {isFr ? 'fiches affichées' : 'fichas apresentadas'}
              </span>
            </div>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label={
              isFr ? 'Filtrer les 73 fiches par catégorie' : 'Filtrar as 73 fichas por categoria'
            }
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === 'all'}
              onClick={() => {
                setCategory('all');
                setMobileView('list');
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                category === 'all'
                  ? 'bg-opex-orange text-white'
                  : 'bg-white text-slate-700 hover:text-opex-dark border border-slate-200'
              }`}
            >
              {isFr ? 'Toutes (73)' : 'Todas (73)'}
            </button>

            {ficheCategoryOrder.map((catKey) => {
              const meta = ficheCategoryMeta[catKey];
              const active = category === catKey;
              return (
                <button
                  key={catKey}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(catKey);
                    setMobileView('list');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-opex-dark text-white'
                      : 'bg-white text-slate-700 hover:text-opex-dark border border-slate-200'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: meta.dot }}
                  />
                  <span>{meta.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Gallery or Master/Detail Split */}
        {catalogMode === 'gallery' ? (
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 bg-opex-bg/60">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {filteredFiches.map((fiche) => {
                const padded = String(fiche.id).padStart(2, '0');
                const meta = ficheCategoryMeta[fiche.cat];
                const hasSim = hasFicheSimulator(fiche.id);
                return (
                  <button
                    key={fiche.id}
                    type="button"
                    onClick={() => {
                      setCatalogMode('split');
                      handleSelectFiche(fiche);
                    }}
                    className="text-left bg-white rounded-xl border border-slate-200 hover:border-opex-orange overflow-hidden flex flex-col justify-between group cursor-pointer transition-all hover:shadow-md"
                  >
                    <div className="aspect-[5/3] w-full border-b border-slate-200 overflow-hidden">
                      <FicheIllustration
                        ficheId={fiche.id}
                        category={fiche.cat}
                        title={fiche.title}
                        size="card"
                        className="w-full h-full group-hover:scale-[1.04] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3 space-y-1">
                      <div className="flex items-center justify-between gap-1 font-mono text-[10px] font-bold">
                        <span className="inline-flex items-center gap-1.5 text-opex-orange tabular-nums">
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: meta.accent }}
                          />
                          #{padded}
                        </span>
                        {hasSim && (
                          <span className="inline-flex items-center gap-1 text-opex-dark">
                            <Calculator className="w-3 h-3 text-opex-orange" />
                            <span>Sim.</span>
                          </span>
                        )}
                      </div>
                      <p className="font-display font-bold text-xs text-opex-dark group-hover:text-opex-orange line-clamp-2 leading-snug">
                        {fiche.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 overflow-hidden">
          {/* Left Master List with Pixar Thumbnail */}
          <div
            className={`${
              mobileView === 'detail' ? 'hidden lg:block' : 'flex-1'
            } lg:col-span-5 min-h-0 overflow-y-auto overscroll-contain p-3.5 sm:p-4 space-y-2.5 lg:border-r border-slate-200`}
          >
            {filteredFiches.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <p className="text-sm text-slate-600">
                  {isFr
                    ? 'Aucune fiche ne correspond à votre recherche.'
                    : 'Nenhuma ficha corresponde à sua pesquisa.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('all');
                    setMobileView('list');
                  }}
                  className="px-4 py-2 rounded-lg bg-opex-dark text-white text-xs font-semibold cursor-pointer"
                >
                  {isFr ? 'Afficher les 73 fiches' : 'Mostrar todas as 73 fichas'}
                </button>
              </div>
            ) : (
              filteredFiches.map((fiche) => {
                const isSelected = activeDetail?.id === fiche.id;
                const padded = String(fiche.id).padStart(2, '0');
                return (
                  <button
                    key={fiche.id}
                    type="button"
                    onClick={() => handleSelectFiche(fiche)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-opex-dark text-white border-opex-dark'
                        : 'bg-opex-bg hover:bg-white text-opex-dark border-slate-200 hover:border-opex-orange'
                    }`}
                  >
                    <div className="w-20 h-12 rounded-lg overflow-hidden border border-slate-200/80 shrink-0">
                      <FicheIllustration
                        ficheId={fiche.id}
                        category={fiche.cat}
                        title={fiche.title}
                        size="card"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono">
                        <span
                          className={`font-bold tabular-nums ${
                            isSelected ? 'text-opex-orange-glow' : 'text-opex-orange'
                          }`}
                        >
                          #{padded}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={`truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {fiche.catName}
                        </span>
                      </div>
                      <p className="font-display font-bold text-xs sm:text-sm leading-snug truncate mt-0.5">
                        {fiche.title}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 line-clamp-1 ${
                          isSelected ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {fiche.definition}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right Detailed Reading Pane */}
          <div
            className={`${
              mobileView === 'list' ? 'hidden lg:flex' : 'flex flex-1'
            } lg:col-span-7 min-h-0 flex-col bg-white`}
          >
            {/* Mobile Back & Stepper Bar */}
            <div className="lg:hidden shrink-0 bg-opex-bg border-b border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setMobileView('list')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-opex-dark text-xs font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span>{isFr ? 'Liste des fiches' : 'Lista de fichas'}</span>
              </button>
              {filteredFiches.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStepFiche(-1)}
                    aria-label={isFr ? 'Fiche précédente' : 'Ficha anterior'}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-opex-dark hover:border-opex-orange cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-[11px] font-semibold text-slate-600 tabular-nums px-1">
                    {activeIndex + 1}/{filteredFiches.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepFiche(1)}
                    aria-label={isFr ? 'Fiche suivante' : 'Ficha seguinte'}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-opex-dark hover:border-opex-orange cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <div
              ref={detailScrollRef}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-5"
            >
              {activeDetail && (
                <>
                  <div className="grid sm:grid-cols-12 gap-4 items-stretch">
                    <div className="sm:col-span-5 rounded-xl overflow-hidden border border-slate-200 aspect-[5/3] sm:aspect-auto">
                      <FicheIllustration
                        ficheId={activeDetail.id}
                        category={activeDetail.cat}
                        title={activeDetail.title}
                        size="modal"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="sm:col-span-7 space-y-2 flex flex-col justify-center">
                      <div className="flex items-center gap-2 font-mono text-xs font-bold text-opex-orange">
                        <span>#{String(activeDetail.id).padStart(2, '0')}</span>
                        <span className="text-slate-300" aria-hidden="true">·</span>
                        <span className="text-slate-600">{activeDetail.catName}</span>
                      </div>
                      <h4 className="font-display font-extrabold text-xl sm:text-2xl text-opex-dark leading-snug">
                        {activeDetail.title}
                      </h4>
                      <div className="rounded-xl bg-opex-orange-soft/80 border border-opex-orange/25 p-3.5 space-y-1">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-opex-orange flex items-center gap-1">
                          <Bookmark className="w-3 h-3" />
                          <span>{isFr ? 'Définition Clé' : 'Definição-Chave'}</span>
                        </p>
                        <p className="text-xs sm:text-sm text-opex-dark leading-relaxed font-medium">
                          {activeDetail.definition}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Operational Rules & Steps */}
                  <div className="space-y-2">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-opex-dark flex items-center gap-1.5">
                      <ListChecks className="w-4 h-4 text-opex-orange" />
                      <span>
                        {isFr
                          ? 'Détail Opérationnel, Règles & Composantes'
                          : 'Detalhe Operacional, Regras & Componentes'}
                      </span>
                    </p>
                    <div className="bg-opex-bg border border-slate-200 rounded-xl p-4 space-y-2.5">
                      {activeDetail.functioning.map((step, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-opex-dark">
                          <span className="font-mono font-bold text-[11px] bg-opex-orange text-white w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed whitespace-pre-line">
                            {step.replace(/^\d+\.\s*/, '')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Field Simulator (for Takt Time, TRS/OEE, Kanban, Safety Stock, TCO) */}
                  <FicheSimulator ficheId={activeDetail.id} lang={lang} />

                  {/* Concrete Field Example */}
                  {activeDetail.example && (
                    <div className="bg-opex-dark text-white rounded-xl border border-slate-800 p-4 space-y-1.5">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-opex-orange-glow flex items-center gap-1.5">
                        <Calculator className="w-3.5 h-3.5" />
                        <span>
                          {isFr ? 'Exemple Concret & Calcul Terrain' : 'Exemplo Concreto & Cálculo de Terreno'}
                        </span>
                      </p>
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed whitespace-pre-line">
                        {activeDetail.example}
                      </p>
                    </div>
                  )}

                  {/* Benefits */}
                  {activeDetail.benefits.length > 0 && (
                    <div className="space-y-2">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-opex-dark">
                        {isFr ? 'Bénéfices Opérationnels' : 'Benefícios Operacionais'}
                      </p>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {activeDetail.benefits.map((b) => (
                          <li
                            key={b}
                            className="flex items-center gap-2 bg-opex-bg border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-opex-dark"
                          >
                            <Check className="w-3.5 h-3.5 text-opex-orange shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Reference Books */}
                  {activeDetail.resources && activeDetail.resources.length > 0 && (
                    <div className="space-y-2">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-opex-dark flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-opex-orange" />
                        <span>
                          {isFr
                            ? 'Ouvrages en Langue Originale'
                            : 'Obras em Língua Original'}
                        </span>
                      </p>
                      <div className="space-y-2">
                        {activeDetail.resources.map((res) => (
                          <div
                            key={res.book}
                            className="bg-opex-bg/70 border border-slate-200 rounded-lg p-3 space-y-1"
                          >
                            <p className="text-xs font-bold text-opex-dark">
                              <span className="text-opex-orange">{res.book}</span> —{' '}
                              <span className="text-slate-700 font-semibold">{res.author}</span>
                            </p>
                            <p className="text-[11px] text-slate-600 leading-relaxed">{res.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {activeDetail && (
              <div className="p-4 bg-opex-bg border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
                <div className="hidden sm:flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStepFiche(-1)}
                    aria-label={isFr ? 'Fiche précédente' : 'Ficha anterior'}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:border-opex-orange text-opex-dark cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepFiche(1)}
                    aria-label={isFr ? 'Fiche suivante' : 'Ficha seguinte'}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:border-opex-orange text-opex-dark cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onDeployTool(`#${String(activeDetail.id).padStart(2, '0')} ${activeDetail.title}`)
                  }
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-center"
                >
                  <span>
                    {isFr
                      ? 'Déployer cette fiche sur votre site'
                      : 'Implementar esta ficha na sua unidade'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
