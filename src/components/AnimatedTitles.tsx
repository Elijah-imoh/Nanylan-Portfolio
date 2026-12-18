import { useEffect, useState } from 'react';

interface AnimatedTitlesProps {
  titles: string[];
  intervalMs?: number;
}

export function AnimatedTitles({ titles, intervalMs = 2800 }: AnimatedTitlesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (titles.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % titles.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [titles, intervalMs]);

  return (
    <div
      className="relative h-9 md:h-11 overflow-hidden flex items-center"
      aria-live="polite"
      aria-atomic="true"
    >
      {titles.map((title, idx) => {
        const isCurrent = idx === activeIndex;
        const isPrevious = idx === (activeIndex - 1 + titles.length) % titles.length;

        let transformClass = 'translate-y-full opacity-0';
        if (isCurrent) {
          transformClass = 'translate-y-0 opacity-100';
        } else if (isPrevious) {
          transformClass = '-translate-y-full opacity-0';
        }

        if (reducedMotion) {
          transformClass = isCurrent ? 'opacity-100' : 'opacity-0 pointer-events-none';
        }

        return (
          <span
            key={title}
            aria-hidden={!isCurrent}
            className={`absolute inset-y-0 left-0 flex items-center font-display text-xl sm:text-2xl md:text-[28px] font-semibold tracking-tight text-[#E5A93C] whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${transformClass}`}
          >
            {title}
          </span>
        );
      })}
    </div>
  );
}
