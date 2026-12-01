import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Language } from '../types';

export interface BackToTopProps {
  lang?: Language;
  threshold?: number;
  bottomClassName?: string;
  className?: string;
}

export function BackToTop({
  lang = 'fr',
  threshold = 500,
  bottomClassName = 'bottom-20 sm:bottom-24',
  className = '',
}: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(window.scrollY > threshold);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, [threshold]);

  const handleScrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const label = lang === 'pt' ? 'Voltar ao topo' : 'Retour en haut';

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label={label}
      title={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed right-5 sm:right-6 ${bottomClassName} z-40 no-print w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-opex-dark hover:bg-opex-orange active:scale-95 text-white border border-slate-700 hover:border-opex-orange shadow-lg shadow-opex-dark/25 flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-opex-orange ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto cursor-pointer'
          : 'opacity-0 translate-y-3 pointer-events-none'
      } ${className}`}
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
