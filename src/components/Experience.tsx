import { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { portfolioData } from '../data';
import { computeRevealDelay } from '../utils/portfolio';
import { Reveal } from './Reveal';

export function Experience() {
  const [expandedCompanies, setExpandedCompanies] = useState<Record<string, boolean>>({});

  const toggleCompany = (company: string) => {
    setExpandedCompanies((prev) => ({
      ...prev,
      [company]: !prev[company],
    }));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-8 sm:py-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <p className="font-mono text-xs text-[#0E7490] dark:text-[#22D3EE] mb-1.5 sm:mb-2">
              Career Timeline
            </p>
            <h2
              id="experience-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2]"
            >
              Experience
            </h2>
          </div>
        </Reveal>

        <div className="space-y-5 sm:space-y-8">
          {portfolioData.experience.map((group, groupIdx) => {
            const isExpanded = Boolean(expandedCompanies[group.company]);

            return (
              <Reveal key={group.company} delayMs={computeRevealDelay(groupIdx, 60, 180)}>
                <article className="liquid-glass liquid-glass-interactive rounded-2xl p-5 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 sm:pb-5 mb-4 sm:mb-6 border-b border-slate-300/50 dark:border-white/10">
                    <h3 className="font-display text-lg sm:text-2xl font-bold text-[#0F172A] dark:text-[#E6EAF2]">
                      {group.company}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                      <MapPin className="w-3.5 h-3.5 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
                      {group.location}
                    </span>
                  </div>

                  <ol className="relative pl-5 sm:pl-6 space-y-5 sm:space-y-8 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-slate-300/80 dark:before:bg-white/15">
                    {group.roles.map((role) => (
                      <li key={`${group.company}-${role.title}`} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute -left-5 sm:-left-6 top-1.5 w-[11px] h-[11px] rounded-full border-2 ${
                            role.current
                              ? 'bg-[#0891B2] border-[#0891B2] dark:bg-[#22D3EE] dark:border-[#22D3EE]'
                              : 'bg-white/80 dark:bg-[#111833] border-slate-400 dark:border-slate-500'
                          }`}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-display text-base sm:text-lg font-semibold text-[#0F172A] dark:text-[#E6EAF2]">
                              {role.title}
                            </h4>
                            {role.current && (
                              <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#0891B2]/12 dark:bg-[#22D3EE]/15 text-[#0E7490] dark:text-[#22D3EE] border border-[#0891B2]/25 dark:border-[#22D3EE]/30 whitespace-nowrap">
                                Current
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[11px] sm:text-xs tabular-nums text-[#475569] dark:text-[#94A3B8]">
                            {role.period}
                          </span>
                        </div>

                        <ul
                          className={`${
                            isExpanded ? 'block' : 'hidden sm:block'
                          } mt-2 space-y-1.5 sm:space-y-2 text-sm sm:text-[15px] text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed list-disc pl-4 marker:text-[#0891B2] dark:marker:text-[#22D3EE]`}
                        >
                          {role.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>

                  <button
                    type="button"
                    onClick={() => toggleCompany(group.company)}
                    aria-expanded={isExpanded}
                    className="sm:hidden mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#0E7490] dark:text-[#22D3EE] hover:underline cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        Hide role details <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Show role details <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
