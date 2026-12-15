import { ArrowUpRight, Github } from 'lucide-react';
import { portfolioData } from '../data';
import { computeRevealDelay, hasValidExternalLink } from '../utils/portfolio';
import { Reveal } from './Reveal';

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-8 sm:py-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <p className="font-mono text-xs text-[#0E7490] dark:text-[#22D3EE] mb-1.5 sm:mb-2">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2]"
            >
              Projects
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          {portfolioData.projects.map((project, idx) => {
            const hasGithub = hasValidExternalLink(project.githubUrl);

            return (
              <Reveal key={project.title} delayMs={computeRevealDelay(idx, 70, 180)} className="flex">
                <article className="liquid-glass liquid-glass-interactive flex flex-col justify-between w-full rounded-2xl p-5 sm:p-6">
                  <div>
                    <p className="font-mono text-xs tabular-nums text-[#475569] dark:text-[#94A3B8] mb-1.5 sm:mb-2">
                      {project.dates}
                    </p>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#E6EAF2] mb-2.5 sm:mb-3 leading-snug">
                      {project.title}
                    </h3>

                    <ul className="space-y-1.5 sm:space-y-2 text-sm text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed list-disc pl-4 marker:text-[#0891B2] dark:marker:text-[#22D3EE] mb-4 sm:mb-5">
                      {project.highlights.map((line, hIdx) => (
                        <li
                          key={hIdx}
                          className={hIdx > 0 ? 'hidden sm:list-item' : 'list-item'}
                        >
                          {line}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="liquid-glass-subtle font-mono text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 rounded-md text-[#1E293B] dark:text-[#E6EAF2]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {hasGithub && project.githubUrl && (
                    <div className="pt-4 mt-4 sm:mt-5 border-t border-slate-300/50 dark:border-white/10">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#0F172A] text-white hover:bg-[#1E293B] dark:bg-[#E6EAF2] dark:text-[#0B1020] dark:hover:bg-white shadow-sm transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        View on GitHub
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
