import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data';
import {
  computeActiveSectionId,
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
    <header className="sticky top-2 sm:top-3 z-50 px-3 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="liquid-glass rounded-2xl px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2] whitespace-nowrap shrink-0 hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors"
          >
            {portfolioData.profile.name}
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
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
                  className={`text-sm font-medium whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-white/80 dark:bg-white/10 text-[#0891B2] dark:text-[#22D3EE] shadow-xs'
                      : 'text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-[#E6EAF2] hover:bg-white/45 dark:hover:bg-white/5'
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
              className="liquid-glass-subtle inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#0F172A] dark:text-[#E6EAF2] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors cursor-pointer"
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
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 bg-[#0891B2] text-white hover:bg-[#0E7490] dark:bg-[#22D3EE] dark:text-[#0B1020] dark:hover:bg-[#67E8F9] shadow-sm transition-colors"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="md:hidden liquid-glass-subtle inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#0F172A] dark:text-[#E6EAF2] transition-colors cursor-pointer"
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
            className="md:hidden mt-2 liquid-glass rounded-2xl p-3 space-y-1"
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
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/80 dark:bg-white/10 text-[#0891B2] dark:text-[#22D3EE]'
                      : 'text-[#1E293B] dark:text-[#CBD5E1] hover:bg-white/50 dark:hover:bg-white/5'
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
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0891B2] dark:text-[#22D3EE] hover:bg-white/50 dark:hover:bg-white/5 transition-colors"
            >
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
