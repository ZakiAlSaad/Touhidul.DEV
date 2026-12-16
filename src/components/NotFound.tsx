import { useState, type PointerEvent } from 'react';
import { ArrowLeft, Compass, FolderGit2, Mail } from 'lucide-react';

interface NotFoundProps {
  pathname: string;
  onNavigate: (targetHash?: string) => void;
}

export function NotFound({ pathname, onNavigate }: NotFoundProps) {
  const [spot, setSpot] = useState({ x: 50, y: 40 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = Math.round(((event.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((event.clientY - rect.top) / rect.height) * 100);
    setSpot({ x, y });
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex-1 flex items-center py-10 sm:py-16"
    >
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div
          onPointerMove={handlePointerMove}
          className="liquid-glass relative overflow-hidden rounded-3xl p-6 sm:p-12 text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 motion-reduce:hidden"
            style={{
              background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(34, 211, 238, 0.22), rgba(139, 92, 246, 0.12) 45%, transparent 72%)`,
            }}
          />

          <div
            aria-hidden="true"
            className="relative mx-auto mb-6 sm:mb-8 w-fit flex items-center justify-center gap-3 sm:gap-5 select-none"
          >
            <span className="font-display text-6xl sm:text-8xl font-bold tracking-tighter text-[#0F172A] dark:text-[#E6EAF2]">
              4
            </span>

            <div className="liquid-glass-subtle relative w-16 h-16 sm:w-24 sm:h-24 rounded-full flex items-center justify-center border border-[#0891B2]/35 dark:border-[#22D3EE]/40">
              <div className="absolute inset-2 rounded-full border border-dashed border-[#0891B2]/45 dark:border-[#22D3EE]/45 animate-spin [animation-duration:18s] motion-reduce:animate-none" />
              <Compass
                className="w-7 h-7 sm:w-10 sm:h-10 text-[#0891B2] dark:text-[#22D3EE]"
                aria-hidden="true"
              />
            </div>

            <span className="font-display text-6xl sm:text-8xl font-bold tracking-tighter bg-gradient-to-br from-[#0891B2] to-[#8B5CF6] dark:from-[#22D3EE] dark:to-[#A78BFA] bg-clip-text text-transparent">
              4
            </span>
          </div>

          <div className="relative space-y-4">
            <div className="liquid-glass-subtle inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-[11px] sm:text-xs text-[#0E7490] dark:text-[#22D3EE] max-w-full overflow-hidden">
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shrink-0" aria-hidden="true" />
              <span className="truncate">
                {pathname || '/'} &middot; 404 NOT FOUND
              </span>
            </div>

            <h1
              id="not-found-heading"
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2]"
            >
              Signal out of bounds
            </h1>

            <p className="text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] max-w-md mx-auto leading-relaxed">
              This route does not match any section of the portfolio. Return to the main page or jump directly to projects or contact.
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0891B2] text-white hover:bg-[#0E7490] dark:bg-[#22D3EE] dark:text-[#0B1020] dark:hover:bg-[#67E8F9] shadow-sm transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to portfolio
              </button>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="liquid-glass-subtle inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0F172A] dark:text-[#E6EAF2] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors cursor-pointer"
              >
                <FolderGit2 className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
                Projects
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="liquid-glass-subtle inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0F172A] dark:text-[#E6EAF2] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
                Contact
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
