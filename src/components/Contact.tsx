import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data';
import { Reveal } from './Reveal';

export function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    let didCopy = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-8 sm:py-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="liquid-glass rounded-3xl p-6 sm:p-10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-12 w-56 h-56 rounded-full bg-[#22D3EE]/20 blur-2xl"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <p className="font-mono text-xs text-[#0E7490] dark:text-[#22D3EE] mb-2">
                  Get in Touch
                </p>
                <h2
                  id="contact-heading"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#E6EAF2] mb-3"
                >
                  Contact
                </h2>
                <p className="text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] max-w-xl">
                  Based in {profile.location}. Reach out by email or connect on GitHub and LinkedIn.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap bg-[#0891B2] text-white hover:bg-[#0E7490] dark:bg-[#22D3EE] dark:text-[#0B1020] dark:hover:bg-[#67E8F9] shadow-sm transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {profile.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                  className="liquid-glass-subtle inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap text-[#0F172A] dark:text-[#E6EAF2] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="liquid-glass-subtle inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap text-[#0F172A] dark:text-[#E6EAF2] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  GitHub
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="liquid-glass-subtle inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap text-[#0F172A] dark:text-[#E6EAF2] hover:border-[#0891B2]/60 dark:hover:border-[#22D3EE]/60 transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
