import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { shouldShowBackToTop } from '../utils/portfolio';

interface BackToTopProps {
  hidden?: boolean;
}

export function BackToTop({ hidden = false }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(shouldShowBackToTop(window.scrollY));
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  const handleClick = () => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const isShown = visible && !hidden;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      aria-hidden={!isShown}
      tabIndex={isShown ? 0 : -1}
      className={`group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 print:hidden liquid-glass liquid-glass-interactive inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#E6EAF2] shadow-lg cursor-pointer transition-all duration-300 ease-out motion-reduce:transition-none ${
        isShown
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
      }`}
    >
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-xl bg-[#0891B2] text-white dark:bg-[#22D3EE] dark:text-[#0B1020] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none">
        <ArrowUp
          className="w-3.5 h-3.5 animate-bounce [animation-duration:2.2s] motion-reduce:animate-none"
          aria-hidden="true"
        />
      </span>
      <span className="font-mono text-[11px] sm:text-xs tracking-wide hidden sm:inline">
        Top
      </span>
    </button>
  );
}
