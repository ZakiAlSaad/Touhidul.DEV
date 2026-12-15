import { GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-8 sm:py-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 sm:gap-6 lg:gap-12 items-start">
          <Reveal>
            <div>
              <p className="font-mono text-xs text-[#0E7490] dark:text-[#22D3EE] mb-2">
                Academic Degree
              </p>
              <h2
                id="education-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2]"
              >
                Education
              </h2>
            </div>
          </Reveal>

          <div className="space-y-4">
            {portfolioData.education.map((edu, idx) => (
              <Reveal key={edu.degree} delayMs={80 + idx * 60}>
                <article className="liquid-glass liquid-glass-interactive rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div className="flex items-start gap-3">
                      <div className="liquid-glass-subtle mt-0.5 p-2.5 rounded-xl text-[#0891B2] dark:text-[#22D3EE]">
                        <GraduationCap className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#E6EAF2]">
                          {edu.degree}
                        </h3>
                        <p className="text-sm sm:text-base font-medium text-[#1E293B] dark:text-[#CBD5E1] mt-1">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-xs tabular-nums text-[#475569] dark:text-[#94A3B8]">
                      {edu.period}
                    </span>
                  </div>

                  <div className="mt-3 pl-13 flex items-center gap-1.5 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                    <MapPin className="w-3.5 h-3.5 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
                    <span>{edu.location}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
