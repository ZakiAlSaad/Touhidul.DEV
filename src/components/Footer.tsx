import { portfolioData } from '../data';

export function Footer() {
  const { profile, footer } = portfolioData;

  return (
    <footer className="py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-300/60 dark:border-white/10 pt-6 text-xs text-[#475569] dark:text-[#94A3B8]">
        <p>
          &copy; {footer.copyrightYear} {profile.name}. All rights reserved.
        </p>
        <a
          href="#top"
          className="font-mono hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
