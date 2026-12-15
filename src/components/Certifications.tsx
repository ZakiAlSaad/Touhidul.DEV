import { portfolioData } from '../data';
import { computeRevealDelay } from '../utils/portfolio';
import { Reveal } from './Reveal';

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-8 sm:py-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <p className="font-mono text-xs text-[#0E7490] dark:text-[#22D3EE] mb-1.5 sm:mb-2">
              Credentials &amp; Recognition
            </p>
            <h2
              id="certifications-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2]"
            >
              Certifications &amp; Awards
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {portfolioData.certifications.map((item, idx) => (
            <Reveal
              key={`${item.title}-${item.year}`}
              delayMs={computeRevealDelay(idx % 3, 60, 180)}
              className="flex"
            >
              <article className="liquid-glass liquid-glass-interactive flex flex-col justify-between w-full rounded-2xl p-5">
                <h3 className="font-display text-base font-semibold text-[#0F172A] dark:text-[#E6EAF2] leading-snug mb-3">
                  {item.title}
                </h3>

                <div className="flex items-baseline justify-between gap-3 pt-3 border-t border-slate-300/60 dark:border-white/10">
                  <span className="text-xs text-[#334155] dark:text-[#94A3B8]">
                    {item.issuer}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#0E7490] dark:text-[#22D3EE] shrink-0">
                    {item.year}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
