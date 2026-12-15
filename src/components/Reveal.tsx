import { useEffect, useRef, useState, type Key, type ReactNode } from 'react';

interface RevealProps {
  key?: Key;
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mediaQuery?.matches) {
      setIsVisible(true);
      return;
    }

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsVisible(true);
      }
    };
    mediaQuery?.addEventListener?.('change', onMotionChange);

    if (isVisible) {
      return () => mediaQuery?.removeEventListener?.('change', onMotionChange);
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return () => mediaQuery?.removeEventListener?.('change', onMotionChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      mediaQuery?.removeEventListener?.('change', onMotionChange);
    };
  }, [isVisible]);

  return (
    <div
      ref={ref}
      data-reveal={isVisible ? 'visible' : 'hidden'}
      style={{ transitionDelay: isVisible ? `${delayMs}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {children}
    </div>
  );
}
