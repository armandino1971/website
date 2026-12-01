import { MouseEvent, useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView, Language } from '../types';
import { homeCopy } from '../data/homeData';

interface NavbarProps {
  lang: Language;
  activeView: AppView;
  onChangeLang: (lang: Language) => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

export function Navbar({ lang, activeView, onChangeLang, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = homeCopy[lang].nav;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const getHref = (view: AppView, sectionId?: string) => {
    const query = new URLSearchParams();
    if (view !== 'home') query.set('view', view);
    if (lang === 'fr') query.set('lang', 'fr');
    const qs = query.toString();
    const hash = sectionId ? `#${sectionId}` : '';
    return `/${qs ? `?${qs}` : ''}${hash || (view === 'home' ? '#top' : '')}`;
  };

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, view: AppView, sectionId?: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  const isHubActive = activeView === 'hub' || activeView === 'principles';

  const navItems: {
    key: string;
    label: string;
    view: AppView;
    sectionId?: string;
    isActive: boolean;
    accent?: boolean;
  }[] = [
    {
      key: 'approach',
      label: t.approach,
      view: 'home',
      sectionId: 'abordagem',
      isActive: false,
    },
    {
      key: 'methodology',
      label: t.methodology,
      view: 'home',
      sectionId: 'metodologia',
      isActive: false,
    },
    {
      key: 'experience',
      label: t.experience,
      view: 'home',
      sectionId: 'casos',
      isActive: false,
    },
    {
      key: 'founder',
      label: t.founder,
      view: 'founder',
      isActive: activeView === 'founder',
    },
    {
      key: 'hub',
      label: t.hub,
      view: 'hub',
      isActive: isHubActive,
      accent: true,
    },
    {
      key: 'roi',
      label: t.roi,
      view: 'home',
      sectionId: 'simulador',
      isActive: false,
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Wordmark */}
          <a
            href={getHref('home')}
            onClick={(e) => handleLink(e, 'home')}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-opex-orange"
          >
            <picture>
              <source srcSet="/assets/aistudio/logo-opex-lean_d2b62a02.webp" type="image/webp" />
              <img
                src="/assets/aistudio/logo-opex-lean_d2b62a02.png"
                alt="OpEx Lean"
                width={44}
                height={44}
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-md object-contain"
              />
            </picture>
            <span className="font-display font-extrabold text-base lg:text-lg tracking-tight text-opex-dark whitespace-nowrap shrink-0">
              OpEx <span className="text-opex-orange">Lean</span>
            </span>
          </a>

          {/* Primary Navigation */}
          <nav
            aria-label={lang === 'fr' ? 'Navigation principale' : 'Navegação principal'}
            className="hidden xl:flex items-center gap-3 2xl:gap-5 text-xs xl:text-[13px] 2xl:text-sm font-medium text-slate-700 shrink-0"
          >
            {navItems.map((item) => (
              <a
                key={item.key}
                href={getHref(item.view, item.sectionId)}
                onClick={(e) => handleLink(e, item.view, item.sectionId)}
                aria-current={item.isActive ? 'page' : undefined}
                className={`hover:text-opex-orange hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                  item.isActive
                    ? 'text-opex-orange font-semibold underline'
                    : item.accent
                    ? 'text-opex-orange font-semibold'
                    : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Zone: Single Language Switcher + Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div
              className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200 shrink-0"
              role="group"
              aria-label={lang === 'fr' ? 'Sélecteur de langue' : 'Seletor de idioma'}
            >
              <button
                type="button"
                onClick={() => onChangeLang('pt')}
                aria-pressed={lang === 'pt'}
                className={`px-2 py-1 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'pt'
                    ? 'bg-[#1E2229] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#1E2229]'
                }`}
              >
                PT-PT
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-2 py-1 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'fr'
                    ? 'bg-[#1E2229] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#1E2229]'
                }`}
              >
                FR
              </button>
            </div>

            <a
              href={getHref('home', 'diagnostico')}
              onClick={(e) => handleLink(e, 'home', 'diagnostico')}
              className="hidden sm:inline-flex items-center justify-center px-3 xl:px-4 2xl:px-5 py-2 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-xs xl:text-[13px] 2xl:text-sm font-semibold transition-colors shadow-xs whitespace-nowrap shrink-0"
            >
              {t.cta}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen
                  ? lang === 'fr'
                    ? 'Fermer le menu'
                    : 'Fechar menu'
                  : lang === 'fr'
                  ? 'Ouvrir le menu'
                  : 'Abrir menu'
              }
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Simplified Mobile Navigation Drawer (mirrors desktop 1:1, no duplicate language row) */}
      {mobileOpen && (
        <nav
          aria-label={lang === 'fr' ? 'Menu mobile' : 'Menu móvel'}
          className="xl:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-1 shadow-xl"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={getHref(item.view, item.sectionId)}
              onClick={(e) => handleLink(e, item.view, item.sectionId)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`block py-2.5 text-sm transition-colors ${
                item.isActive
                  ? 'text-opex-orange font-semibold'
                  : item.accent
                  ? 'text-opex-orange font-semibold'
                  : 'text-slate-800 font-medium hover:text-opex-orange'
              }`}
            >
              {item.label}
            </a>
          ))}

          <div className="pt-3">
            <a
              href={getHref('home', 'diagnostico')}
              onClick={(e) => handleLink(e, 'home', 'diagnostico')}
              className="block w-full text-center py-3 px-4 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-sm font-semibold"
            >
              {t.cta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
