import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { BackToTop } from './components/BackToTop';
import { NotFound } from './components/NotFound';
import { isValidPortfolioPath } from './utils/portfolio';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isNotFound = !isValidPortfolioPath(pathname);

  const navigateToPortfolio = (sectionId?: string) => {
    const targetUrl = sectionId ? `/#${sectionId}` : '/';
    window.history.pushState({}, '', targetUrl);
    setPathname('/');

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        if (sectionId) {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#ECF3FA] text-[#0F172A] dark:bg-[#0B1020] dark:text-[#E6EAF2] transition-colors duration-200 print:bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden"
      >
        <div className="liquid-dot-grid absolute inset-0 opacity-75" />
        <div className="liquid-orb-a absolute -top-28 -left-20 w-[34rem] h-[34rem] rounded-full bg-[#22D3EE]/35 dark:bg-[#22D3EE]/22 blur-3xl" />
        <div className="liquid-orb-b absolute top-[24%] -right-24 w-[32rem] h-[32rem] rounded-full bg-[#8B5CF6]/28 dark:bg-[#8B5CF6]/24 blur-3xl" />
        <div className="liquid-orb-a absolute bottom-[-8rem] left-[24%] w-[36rem] h-[30rem] rounded-full bg-[#38BDF8]/28 dark:bg-[#0891B2]/20 blur-3xl" />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#0891B2] focus:text-white dark:focus:bg-[#22D3EE] dark:focus:text-[#0B1020] focus:text-sm focus:font-semibold print:hidden"
      >
        Skip to main content
      </a>

      <div className={`flex-1 flex flex-col ${cvOpen ? 'print:hidden' : ''}`}>
        <Navbar onNavigateHome={isNotFound ? navigateToPortfolio : undefined} />

        <main id="main-content" className="flex-1 flex flex-col">
          {isNotFound ? (
            <NotFound pathname={pathname} onNavigate={navigateToPortfolio} />
          ) : (
            <>
              <Hero onOpenCv={() => setCvOpen(true)} />
              <About />
              <Experience />
              <Projects />
              <Skills />
              <Education />
              <Certifications />
              <Contact />
            </>
          )}
        </main>

        <Footer />
      </div>

      <BackToTop hidden={cvOpen || isNotFound} />
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}


