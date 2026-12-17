import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data';
import {
  computeActiveSectionId,
  isNavbarScrolled,
  safeGetTheme,
  safeSetTheme,
  type ThemeMode,
} from '../utils/portfolio';

interface NavbarProps {
  onNavigateHome?: (sectionId?: string) => void;
}

export function Navbar({ onNavigateHome }: NavbarProps) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    return safeGetTheme(window.localStorage);
  });
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    safeSetTheme(theme, window.localStorage);
  }, [theme]);

  useEffect(() => {
    const sectionIds = [...portfolioData.navigation.map((n) => n.id), 'certifications', 'contact'];

    const updateActive = () => {
      setScrolled(isNavbarScrolled(window.scrollY));
      const positions = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return { id, top: el.offsetTop };
        })
        .filter((item): item is { id: string; top: number } => item !== null);

      if (window.scrollY < 160) {
        setActiveId('');
        return;
      }

      setActiveId(computeActiveSectionId(positions, window.scrollY, 150));
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white dark:bg-[#0E1529] border-b transition-shadow duration-200 ${
        scrolled
          ? 'border-slate-200 dark:border-slate-800 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.14)] dark:shadow-[0_8px_28px_-10px_rgba(2,6,23,0.85)]'
          : 'border-slate-200/80 dark:border-slate-800/80'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2] whitespace-nowrap shrink-0 hover:text-[#0891B2] dark:hover:text-[#22D3EE]"
        >
          {portfolioData.profile.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {portfolioData.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  if (onNavigateHome) {
                    e.preventDefault();
                    onNavigateHome(item.id);
                  }
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative text-sm font-medium whitespace-nowrap shrink-0 py-1 ${
                  isActive
                    ? 'text-[#0E7490] dark:text-[#22D3EE] after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#0891B2] dark:after:bg-[#22D3EE]'
                    : 'text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-[#E6EAF2] hover:underline decoration-slate-300 dark:decoration-slate-600 underline-offset-8'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={theme === 'dark'}
            className="inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-xl bg-slate-50 dark:bg-[#16203B] border border-slate-200 dark:border-slate-700/80 text-[#0F172A] dark:text-[#E6EAF2] hover:bg-slate-100 dark:hover:bg-[#1D2A4A] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#334155]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome('contact');
              }
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 bg-[#0891B2] text-white hover:bg-[#0E7490] dark:bg-[#22D3EE] dark:text-[#0B1020] dark:hover:bg-[#67E8F9] shadow-sm"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-50 dark:bg-[#16203B] border border-slate-200 dark:border-slate-700/80 text-[#0F172A] dark:text-[#E6EAF2] hover:bg-slate-100 dark:hover:bg-[#1D2A4A] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden absolute left-0 right-0 top-full bg-white dark:bg-[#0E1529] border-t border-b border-slate-200 dark:border-slate-800 shadow-lg px-4 py-3 space-y-1"
        >
          {portfolioData.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (onNavigateHome) {
                    e.preventDefault();
                    onNavigateHome(item.id);
                  }
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  isActive
                    ? 'bg-cyan-50 dark:bg-[#22D3EE]/12 text-[#0E7490] dark:text-[#22D3EE]'
                    : 'text-[#1E293B] dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => {
              setMobileOpen(false);
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome('contact');
              }
            }}
            className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0E7490] dark:text-[#22D3EE] hover:bg-slate-100 dark:hover:bg-white/5"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
