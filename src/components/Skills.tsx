import { portfolioData } from '../data';
import { computeRevealDelay } from '../utils/portfolio';
import { Reveal } from './Reveal';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-8 sm:py-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <p className="font-mono text-xs text-[#0E7490] dark:text-[#22D3EE] mb-1.5 sm:mb-2">
              Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2]"
            >
              Skills
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {portfolioData.skills.map((group, idx) => (
            <Reveal
              key={group.category}
              delayMs={computeRevealDelay(idx % 2, 70, 140)}
              className="flex"
            >
              <div className="liquid-glass liquid-glass-interactive w-full rounded-2xl p-5 sm:p-6">
                <h3 className="font-display text-base font-semibold text-[#0F172A] dark:text-[#E6EAF2] mb-4">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="liquid-glass-subtle font-mono text-xs sm:text-[13px] px-3 py-1.5 rounded-lg text-[#0F172A] dark:text-[#E6EAF2]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
