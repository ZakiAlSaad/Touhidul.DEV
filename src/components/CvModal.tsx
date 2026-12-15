import { useEffect, useState } from 'react';
import { Check, Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import { portfolioData } from '../data';
import { downloadPdfFromUrl } from '../utils/cvDownload';
import { hasValidExternalLink } from '../utils/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const { profile, about, experience, projects, skills, education, certifications } = portfolioData;

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleDownload = async () => {
    setDownloadState('loading');
    const result = await downloadPdfFromUrl(profile.cvUrl, profile.cvFilename);
    setDownloadState(result.ok ? 'done' : 'error');
    window.setTimeout(() => setDownloadState('idle'), 2400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="cv-modal-backdrop fixed inset-0 z-50 flex flex-col bg-slate-950/60 backdrop-blur-md p-2.5 sm:p-6 print:static print:bg-white print:p-0 print:backdrop-blur-none"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-w-4xl w-full mx-auto flex flex-col max-h-full min-h-0 print:max-w-none print:max-h-none">
        <div className="bg-white/88 dark:bg-[#111833]/90 backdrop-blur-xl border border-white/80 dark:border-white/15 shadow-xl rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3 mb-2.5 sm:mb-3 flex flex-wrap items-center justify-between gap-2.5 print:hidden">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#0891B2]/12 dark:bg-[#22D3EE]/15 border border-[#0891B2]/25 dark:border-[#22D3EE]/30 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="cv-modal-title"
                className="font-display text-sm sm:text-base font-bold text-[#0F172A] dark:text-[#E6EAF2] truncate"
              >
                Curriculum Vitae
              </h2>
              <p className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8] truncate">
                {profile.cvFilename}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloadState === 'loading'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap bg-[#0891B2] text-white hover:bg-[#0E7490] dark:bg-[#22D3EE] dark:text-[#0B1020] dark:hover:bg-[#67E8F9] disabled:opacity-70 transition-colors cursor-pointer"
            >
              {downloadState === 'done' ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4" aria-hidden="true" />
              )}
              {downloadState === 'loading'
                ? 'Preparing...'
                : downloadState === 'done'
                  ? 'Downloaded'
                  : 'Download PDF'}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="liquid-glass-subtle hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#E6EAF2] hover:border-[#0891B2]/50 dark:hover:border-[#22D3EE]/50 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
              Print
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="liquid-glass-subtle inline-flex items-center justify-center w-9 h-9 rounded-xl text-[#1E293B] dark:text-[#E6EAF2] hover:border-[#0891B2]/50 dark:hover:border-[#22D3EE]/50 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="cv-sheet-scroll overflow-y-auto rounded-2xl shadow-2xl border border-slate-200/90 bg-white text-[#1E293B] print:overflow-visible print:shadow-none print:border-0 print:rounded-none">
          <article className="p-5 sm:p-10 space-y-6 print:p-0">
            <header className="border-b-2 border-[#0891B2] pb-4">
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                {profile.name}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#0E7490] mt-1">
                {profile.titleLine}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
                <span>{profile.location}</span>
                <span aria-hidden="true" className="text-slate-300">
                  &bull;
                </span>
                <a href={`mailto:${profile.email}`} className="text-[#0E7490] hover:underline">
                  {profile.email}
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  &bull;
                </span>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0E7490] hover:underline"
                >
                  {profile.linkedinUrl.replace('https://www.', '')}
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  &bull;
                </span>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0E7490] hover:underline"
                >
                  {profile.githubUrl.replace('https://', '')}
                </a>
              </div>
            </header>

            <section className="space-y-2.5">
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#0F172A] border-b border-slate-200 pb-1.5 flex items-center gap-2">
                <span className="inline-block w-1 h-3.5 bg-[#0891B2] rounded-sm" aria-hidden="true" />
                Professional Summary
              </h4>
              <div className="bg-slate-50 border border-slate-200/80 border-l-[3px] border-l-[#0891B2] rounded-md p-3.5 space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#334155]">
                {about.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="space-y-2.5">
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#0F172A] border-b border-slate-200 pb-1.5 flex items-center gap-2">
                <span className="inline-block w-1 h-3.5 bg-[#0891B2] rounded-sm" aria-hidden="true" />
                Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {skills.map((group) => (
                  <div
                    key={group.category}
                    className="bg-slate-50 border border-slate-200/80 rounded-md p-3"
                  >
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wide text-[#0E7490] mb-1">
                      {group.category}
                    </p>
                    <p className="text-xs leading-relaxed text-[#334155]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#0F172A] border-b border-slate-200 pb-1.5 flex items-center gap-2">
                <span className="inline-block w-1 h-3.5 bg-[#0891B2] rounded-sm" aria-hidden="true" />
                Experience
              </h4>
              <div className="space-y-4">
                {experience.map((group) => (
                  <div key={group.company}>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h5 className="font-display text-sm font-bold text-[#0F172A]">
                        {group.company}
                      </h5>
                      <span className="font-mono text-[11px] text-[#64748B]">{group.location}</span>
                    </div>
                    <div className="border-l-2 border-slate-200 pl-3.5 space-y-3">
                      {group.roles.map((role) => (
                        <div key={`${group.company}-${role.title}-${role.period}`}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs sm:text-[13px] font-bold text-[#0F172A]">
                                {role.title}
                              </span>
                              {role.current && (
                                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E7490] bg-[#ECFEFF] border border-[#A5F3FC] px-1.5 py-0.5 rounded">
                                  Current
                                </span>
                              )}
                            </div>
                            <span className="font-mono text-[11px] font-semibold text-[#475569]">
                              {role.period}
                            </span>
                          </div>
                          <ul className="mt-1 list-disc pl-4 space-y-0.5 text-xs text-[#334155] leading-relaxed">
                            {role.bullets.map((bullet, idx) => (
                              <li key={idx}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-2.5">
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#0F172A] border-b border-slate-200 pb-1.5 flex items-center gap-2">
                <span className="inline-block w-1 h-3.5 bg-[#0891B2] rounded-sm" aria-hidden="true" />
                Projects
              </h4>
              <div className="space-y-2.5">
                {projects.map((project) => {
                  const hasRepo = hasValidExternalLink(project.githubUrl);
                  return (
                    <div
                      key={project.title}
                      className="bg-slate-50 border border-slate-200/80 rounded-md p-3"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="text-xs sm:text-[13px] font-bold text-[#0F172A]">
                          {project.title}
                        </h5>
                        <span className="font-mono text-[11px] font-semibold text-[#475569]">
                          {project.dates}
                        </span>
                      </div>
                      <ul className="mt-1 list-disc pl-4 space-y-0.5 text-xs text-[#334155] leading-relaxed">
                        {project.highlights.map((line, idx) => (
                          <li key={idx}>{line}</li>
                        ))}
                      </ul>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[10px] font-semibold text-[#0F172A] bg-white border border-slate-200 rounded px-1.5 py-0.5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        {hasRepo && project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0E7490] hover:underline"
                          >
                            GitHub
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="space-y-2.5">
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#0F172A] border-b border-slate-200 pb-1.5 flex items-center gap-2">
                <span className="inline-block w-1 h-3.5 bg-[#0891B2] rounded-sm" aria-hidden="true" />
                Education & Languages
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2.5">
                {education.map((item) => (
                  <div
                    key={item.degree}
                    className="bg-slate-50 border border-slate-200/80 rounded-md p-3 flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs sm:text-[13px] font-bold text-[#0F172A]">
                        {item.degree}
                      </p>
                      <p className="text-xs text-[#475569] mt-0.5">
                        {item.institution} · {item.location}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#475569]">
                      {item.period}
                    </span>
                  </div>
                ))}
                <div className="bg-slate-50 border border-slate-200/80 rounded-md p-3 min-w-[150px]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E7490]">
                    Languages
                  </p>
                  <p className="text-xs sm:text-[13px] font-semibold text-[#0F172A] mt-0.5">
                    {profile.languages}
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-2.5">
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#0F172A] border-b border-slate-200 pb-1.5 flex items-center gap-2">
                <span className="inline-block w-1 h-3.5 bg-[#0891B2] rounded-sm" aria-hidden="true" />
                Certifications & Awards
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {certifications.map((cert) => (
                  <div
                    key={`${cert.title}-${cert.year}`}
                    className="border border-slate-200/80 rounded-md px-3 py-2 flex items-baseline justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0F172A] leading-snug">
                        {cert.title}
                      </p>
                      <p className="text-[11px] text-[#64748B] leading-snug">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-[#0E7490] shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
