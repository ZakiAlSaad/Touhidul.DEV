import { useState } from 'react';
import { ArrowDownRight, Check, Download, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data';
import { downloadPdfFromUrl } from '../utils/cvDownload';
import { getCurrentWorkSummary, getInitials } from '../utils/portfolio';

interface HeroProps {
  onOpenCv: () => void;
}

export function Hero({ onOpenCv }: HeroProps) {
  const { profile, quickFacts, experience } = portfolioData;
  const currentWork = getCurrentWorkSummary(experience);
  const [imgFailed, setImgFailed] = useState(false);
  const [cvState, setCvState] = useState<'idle' | 'loading' | 'done'>('idle');

  const initials = profile.initials || getInitials(profile.name);
  const showPhoto = Boolean(profile.photoUrl.trim()) && !imgFailed;

  const handleDownloadCv = async () => {
    setCvState('loading');
    const result = await downloadPdfFromUrl(profile.cvUrl, profile.cvFilename);
    if (result.ok) {
      setCvState('done');
      window.setTimeout(() => setCvState('idle'), 2400);
    } else {
      setCvState('idle');
      onOpenCv();
    }
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative pt-6 sm:pt-12 pb-8 sm:pb-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="liquid-glass rounded-3xl p-5 sm:p-10 lg:p-12 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-gradient-to-br from-[#22D3EE]/30 to-[#8B5CF6]/25 blur-2xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <p className="font-mono text-[11px] sm:text-sm font-medium text-[#0E7490] dark:text-[#22D3EE] mb-2.5 sm:mb-4 tracking-wide">
                {profile.titleLine}
              </p>

              <h1
                id="hero-heading"
                className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2] leading-[1.08] text-balance mb-3 sm:mb-5"
              >
                {profile.name}
              </h1>

              <p className="text-sm sm:text-lg text-[#334155] dark:text-[#CBD5E1] leading-relaxed max-w-2xl mb-6 sm:mb-8">
                {profile.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-5 sm:mb-7">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 bg-[#0891B2] text-white hover:bg-[#0E7490] dark:bg-[#22D3EE] dark:text-[#0B1020] dark:hover:bg-[#67E8F9] shadow-sm transition-colors"
                >
                  View projects
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadCv}
                  disabled={cvState === 'loading'}
                  className="liquid-glass-subtle inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 text-[#0F172A] dark:text-[#E6EAF2] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 disabled:opacity-70 transition-colors cursor-pointer"
                >
                  {cvState === 'done' ? (
                    <Check className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
                  ) : (
                    <Download className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
                  )}
                  {cvState === 'loading'
                    ? 'Downloading...'
                    : cvState === 'done'
                      ? 'Downloaded'
                      : 'Download CV'}
                </button>

                <button
                  type="button"
                  onClick={onOpenCv}
                  className="liquid-glass-subtle inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 text-[#1E293B] dark:text-[#E6EAF2] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
                  View CV
                </button>

                <a
                  href="#contact"
                  className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 text-[#1E293B] dark:text-[#E6EAF2] hover:bg-white/45 dark:hover:bg-white/10 transition-colors"
                >
                  Contact
                </a>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3" aria-label="Social links">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="liquid-glass-subtle inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#1E293B] dark:text-[#E6EAF2] hover:text-[#0891B2] dark:hover:text-[#22D3EE] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="liquid-glass-subtle inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#1E293B] dark:text-[#E6EAF2] hover:text-[#0891B2] dark:hover:text-[#22D3EE] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label={`Email ${profile.email}`}
                  className="liquid-glass-subtle inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#1E293B] dark:text-[#E6EAF2] hover:text-[#0891B2] dark:hover:text-[#22D3EE] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-start lg:justify-end">
              <div className="liquid-glass-subtle relative w-28 h-28 sm:w-44 sm:h-44 lg:w-48 lg:h-48 rounded-full p-1.5 shadow-md">
                {showPhoto ? (
                  <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-[#22D3EE]/25 via-white/40 to-[#8B5CF6]/25 dark:from-[#22D3EE]/20 dark:via-[#111833]/75 dark:to-[#8B5CF6]/25 border border-white/75 dark:border-white/15">
                    <img
                      src={profile.photoUrl}
                      alt={profile.photoAlt}
                      onError={() => setImgFailed(true)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top scale-105"
                    />
                  </div>
                ) : (
                  <div
                    role="img"
                    aria-label={`${profile.name} initials placeholder ${initials}`}
                    className="w-full h-full rounded-full bg-gradient-to-br from-white/75 via-[#E0F2FE]/60 to-[#EDE9FE]/60 dark:from-[#1A254B]/80 dark:via-[#111833]/80 dark:to-[#1E1B4B]/75 border border-white/80 dark:border-white/15 flex items-center justify-center"
                  >
                    <span className="font-display text-xl sm:text-4xl font-bold tracking-wider text-[#0891B2] dark:text-[#22D3EE]">
                      {initials}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <dl
            className={`relative mt-6 sm:mt-10 pt-5 sm:pt-7 border-t border-slate-300/50 dark:border-white/10 grid gap-3.5 sm:gap-6 ${
              currentWork
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.55fr_0.95fr_1.2fr_0.85fr]'
                : 'grid-cols-1 sm:grid-cols-3'
            }`}
          >
            {currentWork && (
              <div className="space-y-0.5 sm:space-y-1 min-w-0">
                <dt className="font-mono text-[11px] sm:text-xs text-[#475569] dark:text-[#94A3B8]">
                  Currently
                </dt>
                <dd className="min-w-0">
                  <a
                    href="#experience"
                    className="group inline-block text-left focus-visible:rounded-md"
                  >
                    <span className="block text-sm sm:text-[15px] font-semibold text-[#0F172A] dark:text-[#E6EAF2] group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] group-hover:underline underline-offset-4 transition-colors leading-snug">
                      {currentWork.primaryTitle}
                    </span>
                    <span className="block font-mono text-[11px] sm:text-xs text-[#0E7490] dark:text-[#22D3EE] mt-0.5 leading-snug">
                      {currentWork.primaryCompany}
                      {currentWork.secondaryLabel ? ` · ${currentWork.secondaryLabel}` : ''}
                    </span>
                  </a>
                </dd>
              </div>
            )}
            {quickFacts.map((fact) => (
              <div key={fact.label} className="space-y-0.5 sm:space-y-1 min-w-0">
                <dt className="font-mono text-[11px] sm:text-xs text-[#475569] dark:text-[#94A3B8]">
                  {fact.label}
                </dt>
                <dd className="text-sm sm:text-[15px] font-semibold text-[#0F172A] dark:text-[#E6EAF2] leading-snug">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
