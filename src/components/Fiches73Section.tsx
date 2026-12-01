import { Suspense, lazy, useMemo, useState } from 'react';
import { ArrowRight, Calculator, Images, LayoutGrid, Maximize2, Search, X } from 'lucide-react';
import { Language } from '../types';
import {
  FicheCategory,
  FicheTerrain,
  ficheCategoryMeta,
  ficheCategoryOrder,
  fichesByLang,
} from '../data/fiches73';
import { FicheIllustration } from './FicheIllustration';
import { hasFicheSimulator } from './FicheSimulator';

const FicheDetailModal = lazy(() =>
  import('./FicheDetailModal').then((m) => ({ default: m.FicheDetailModal }))
);

interface Fiches73SectionProps {
  lang: Language;
  onChangeLang?: (lang: Language) => void;
  kicker: string;
  title: string;
  subtitle: string;
  openCatalogBtn: string;
  openDiagnosticBtn: string;
  onOpenFullCatalog: () => void;
  onOpenPrinciples: () => void;
  onDeployFiche: (ficheTitle: string) => void;
}

const INITIAL_VISIBLE_COUNT = 12;

export function Fiches73Section({
  lang,
  onChangeLang,
  kicker,
  title,
  subtitle,
  openCatalogBtn,
  openDiagnosticBtn,
  onOpenFullCatalog,
  onOpenPrinciples,
  onDeployFiche,
}: Fiches73SectionProps) {
  const isFr = lang === 'fr';
  const allFiches = fichesByLang[lang];

  const [categoryFilter, setCategoryFilter] = useState<'all' | FicheCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'gallery'>('grid');
  const [showAllUnfiltered, setShowAllUnfiltered] = useState(false);
  const [activeFicheId, setActiveFicheId] = useState<number | null>(null);

  const filteredFiches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allFiches.filter((f) => {
      if (categoryFilter !== 'all' && f.cat !== categoryFilter) return false;
      if (!q) return true;
      const hay = [
        String(f.id),
        f.title,
        f.catName,
        f.definition,
        f.example,
        ...f.functioning,
        ...f.benefits,
        ...(f.resources || []).map((r) => `${r.book} ${r.author}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allFiches, categoryFilter, searchQuery]);

  const isFiltered = categoryFilter !== 'all' || searchQuery.trim().length > 0;
  const displayedFiches =
    viewMode === 'gallery' || isFiltered || showAllUnfiltered
      ? filteredFiches
      : filteredFiches.slice(0, INITIAL_VISIBLE_COUNT);

  const activeFiche: FicheTerrain | null =
    activeFicheId !== null
      ? allFiches.find((item) => item.id === activeFicheId) ?? null
      : null;

  const activeIndex = activeFiche
    ? filteredFiches.findIndex((item) => item.id === activeFiche.id)
    : -1;

  const handleStepModal = (delta: number) => {
    if (filteredFiches.length === 0) return;
    const base = activeIndex >= 0 ? activeIndex : 0;
    const nextIdx = (base + delta + filteredFiches.length) % filteredFiches.length;
    setActiveFicheId(filteredFiches[nextIdx]?.id ?? null);
  };

  return (
    <section
      id="ferramentas"
      className="py-20 lg:py-24 bg-opex-bg border-b border-slate-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-opex-orange">
              {kicker}
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-opex-dark mt-2 text-balance">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenFullCatalog}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-opex-dark hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5 text-opex-orange-glow" />
              <span>{openCatalogBtn}</span>
            </button>
            <button
              type="button"
              onClick={onOpenPrinciples}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{openDiagnosticBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        {/* Search & Category Filters Bar */}
        <div className="bg-opex-dark text-white rounded-2xl border border-slate-800 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={
                  isFr
                    ? 'Rechercher parmi les 73 fiches terrain'
                    : 'Pesquisar nas 73 fichas de terreno'
                }
                placeholder={
                  isFr
                    ? 'Rechercher une fiche, un outil (5S, SMED, AIC, TPM...), un calcul (Takt, TRS, TCO...) ou un auteur...'
                    : 'Pesquisar uma ficha, ferramenta (5S, SMED, AIC, TPM...), cálculo (Takt, OEE, TCO...) ou autor...'
                }
                className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-opex-orange"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isFr ? 'Effacer la recherche' : 'Limpar pesquisa'}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* View Mode Switcher: Grille Détaillée vs Mode Galerie Visuelle */}
              <div
                className="inline-flex items-center p-1 rounded-lg bg-slate-900 border border-slate-700"
                role="group"
                aria-label={isFr ? 'Mode d’affichage' : 'Modo de visualização'}
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'grid'
                      ? 'bg-opex-orange text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{isFr ? 'Fiches' : 'Fichas'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('gallery')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'gallery'
                      ? 'bg-opex-orange text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Images className="w-3.5 h-3.5" />
                  <span>{isFr ? 'Galerie Visuelle (73)' : 'Galeria Visual (73)'}</span>
                </button>
              </div>

              {onChangeLang && (
                <div
                  className="inline-flex items-center p-1 rounded-lg bg-slate-900 border border-slate-700"
                  role="group"
                  aria-label={isFr ? 'Langue' : 'Idioma'}
                >
                  <button
                    type="button"
                    onClick={() => onChangeLang('pt')}
                    className={`px-2 py-1.5 rounded-md text-[11px] font-mono font-semibold cursor-pointer ${
                      lang === 'pt' ? 'bg-white text-opex-dark' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    PT
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('fr')}
                    className={`px-2 py-1.5 rounded-md text-[11px] font-mono font-semibold cursor-pointer ${
                      lang === 'fr' ? 'bg-white text-opex-dark' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    FR
                  </button>
                </div>
              )}

              <div className="font-mono text-xs font-semibold text-slate-300 tabular-nums whitespace-nowrap">
                <span className="text-opex-orange-glow font-bold">{filteredFiches.length}</span> / {allFiches.length}{' '}
                {isFr ? 'fiches' : 'fichas'}
              </div>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={isFr ? 'Filtrer par catégorie' : 'Filtrar por categoria'}
          >
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'all'}
              onClick={() => setCategoryFilter('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                categoryFilter === 'all'
                  ? 'bg-opex-orange text-white'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700'
              }`}
            >
              {isFr ? 'Toutes (73)' : 'Todas (73)'}
            </button>

            {ficheCategoryOrder.map((catKey) => {
              const meta = ficheCategoryMeta[catKey];
              const active = categoryFilter === catKey;
              return (
                <button
                  key={catKey}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(catKey)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-opex-orange text-white'
                      : 'bg-slate-800/80 text-slate-200 hover:text-white border border-slate-700'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: active ? '#FFFFFF' : meta.dot }}
                  />
                  <span>{meta.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Illustrated Grid of Fiches */}
        {displayedFiches.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <p className="font-display font-bold text-lg text-opex-dark">
              {isFr ? 'Aucune fiche trouvée' : 'Nenhuma ficha encontrada'}
            </p>
            <p className="text-sm text-slate-600">
              {isFr
                ? 'Modifiez votre recherche ou sélectionnez une autre catégorie.'
                : 'Altere a sua pesquisa ou selecione outra categoria.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
              }}
              className="mt-2 px-4 py-2 rounded-lg bg-opex-dark text-white text-xs font-semibold cursor-pointer"
            >
              {isFr ? 'Afficher les 73 fiches' : 'Mostrar todas as 73 fichas'}
            </button>
          </div>
        ) : viewMode === 'gallery' ? (
          /* Panoramic Visual Gallery Mode (All 73 Pixar-style infographics at a glance) */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {displayedFiches.map((fiche) => {
              const catMeta = ficheCategoryMeta[fiche.cat];
              const paddedId = String(fiche.id).padStart(2, '0');
              const hasSim = hasFicheSimulator(fiche.id);
              return (
                <button
                  key={fiche.id}
                  type="button"
                  onClick={() => setActiveFicheId(fiche.id)}
                  className="text-left bg-white rounded-xl border border-slate-200 hover:border-opex-orange overflow-hidden flex flex-col justify-between group cursor-pointer transition-all hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-opex-orange"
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
                          style={{ backgroundColor: catMeta.accent }}
                        />
                        #{paddedId}
                      </span>
                      {hasSim && (
                        <span className="inline-flex items-center gap-1 text-opex-dark">
                          <Calculator className="w-3 h-3 text-opex-orange" />
                          <span>{isFr ? 'Calc.' : 'Sim.'}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-xs text-opex-dark group-hover:text-opex-orange transition-colors leading-snug line-clamp-2">
                      {fiche.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {displayedFiches.map((fiche) => {
              const catMeta = ficheCategoryMeta[fiche.cat];
              const paddedId = String(fiche.id).padStart(2, '0');
              const hasSim = hasFicheSimulator(fiche.id);
              return (
                <button
                  key={fiche.id}
                  type="button"
                  onClick={() => setActiveFicheId(fiche.id)}
                  className="text-left bg-white rounded-2xl border border-slate-200 hover:border-opex-orange overflow-hidden flex flex-col justify-between group cursor-pointer transition-all hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-opex-orange"
                >
                  <div>
                    {/* Pixar-style Orange & Light Gray Illustration */}
                    <div className="aspect-[5/3] w-full border-b border-slate-200 overflow-hidden">
                      <FicheIllustration
                        ficheId={fiche.id}
                        category={fiche.cat}
                        title={fiche.title}
                        size="card"
                        className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>

                    <div className="p-5 pb-3 space-y-2">
                      {/* Zero-pill unboxed metadata line */}
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: catMeta.accent }}
                          />
                          <span className="text-opex-orange tabular-nums">#{paddedId}</span>
                          <span className="text-slate-300" aria-hidden="true">·</span>
                          <span className="text-slate-500 truncate">{fiche.catName}</span>
                        </div>
                        {hasSim && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-opex-orange shrink-0">
                            <Calculator className="w-3 h-3" />
                            <span>{isFr ? 'Sim.' : 'Sim.'}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display font-bold text-base text-opex-dark group-hover:text-opex-orange transition-colors leading-snug line-clamp-2">
                        {fiche.title}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {fiche.definition}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-opex-dark group-hover:text-opex-orange">
                    <span>
                      {hasSim
                        ? isFr
                          ? 'Simulateur + Fiche'
                          : 'Simulador + Ficha'
                        : isFr
                        ? 'Détail + Exemple'
                        : 'Detalhe + Exemplo'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Expand / Collapse all 73 toggle when unfiltered in grid mode */}
        {viewMode === 'grid' && !isFiltered && filteredFiches.length > INITIAL_VISIBLE_COUNT && (
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAllUnfiltered((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-opex-dark hover:bg-opex-orange text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>
                {showAllUnfiltered
                  ? isFr
                    ? 'Réduire l’affichage (12 premières fiches)'
                    : 'Reduzir apresentação (12 primeiras fichas)'
                  : isFr
                  ? `Afficher toutes les ${allFiches.length} fiches illustrées`
                  : `Mostrar todas as ${allFiches.length} fichas ilustradas`}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        )}
      </div>

      {/* Full Fiche Detail Modal */}
      {activeFiche && (
        <Suspense fallback={null}>
          <FicheDetailModal
            fiche={activeFiche}
            lang={lang}
            onChangeLang={onChangeLang}
            onClose={() => setActiveFicheId(null)}
            onStep={handleStepModal}
            currentPosition={
              activeIndex >= 0
                ? { index: activeIndex, total: filteredFiches.length }
                : null
            }
            onDeployFiche={(ficheTitle) => {
              setActiveFicheId(null);
              onDeployFiche(ficheTitle);
            }}
          />
        </Suspense>
      )}
    </section>
  );
}
