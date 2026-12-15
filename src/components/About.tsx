import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { portfolioData } from '../data';
import { Reveal } from './Reveal';

export function About() {
  const [expandedMobile, setExpandedMobile] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-8 sm:py-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="liquid-glass rounded-3xl p-5 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 sm:gap-6 lg:gap-12 items-start">
              <div>
                <p className="font-mono text-xs text-[#0E7490] dark:text-[#22D3EE] mb-1.5 sm:mb-2">
                  Background
                </p>
                <h2
                  id="about-heading"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2]"
                >
                  About
                </h2>
              </div>

              <div>
                <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed max-w-[68ch]">
                  {portfolioData.about.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={idx > 0 && !expandedMobile ? 'hidden sm:block' : 'block'}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {portfolioData.about.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setExpandedMobile((prev) => !prev)}
                    aria-expanded={expandedMobile}
                    className="sm:hidden mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#0E7490] dark:text-[#22D3EE] hover:underline cursor-pointer"
                  >
                    {expandedMobile ? (
                      <>
                        Show less <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Read more <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
