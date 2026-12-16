import { portfolioData } from '../data';
import { hasValidExternalLink } from '../utils/portfolio';

export function Footer() {
  const { profile, footer } = portfolioData;
  const hasCreditLink = hasValidExternalLink(footer.creditUrl);

  return (
    <footer className="py-8 pb-20 sm:pb-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 border-t border-slate-300/60 dark:border-white/10 pt-6 text-xs text-[#475569] dark:text-[#94A3B8] text-center sm:text-left">
        <p>
          &copy; {footer.copyrightYear} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-[11px] sm:text-xs">
          Built by{' '}
          {hasCreditLink && footer.creditUrl ? (
            <a
              href={footer.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0E7490] dark:text-[#22D3EE] hover:underline underline-offset-4 transition-colors"
            >
              {footer.creditName}
            </a>
          ) : (
            <span className="font-semibold text-[#0E7490] dark:text-[#22D3EE]">
              {footer.creditName}
            </span>
          )}
        </p>
      </div>
    </footer>
  );
}


