import { useState, useEffect } from 'react';
import { ArrowDown, Calendar } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { AnimatedTitles } from './AnimatedTitles';
import { Showreel } from './Showreel';
import { BookCallModal } from './BookCallModal';

interface CalNamespaceApi {
  (...args: unknown[]): void;
  q?: unknown[];
}

interface CalGlobalApi {
  (...args: unknown[]): void;
  loaded?: boolean;
  ns?: Record<string, CalNamespaceApi>;
  q?: unknown[];
  config?: {
    forwardQueryParams?: boolean;
    [key: string]: unknown;
  };
}

declare global {
  interface Window {
    Cal?: CalGlobalApi;
  }
}

interface HeroProps {
  onExploreWork: () => void;
}

export function Hero({ onExploreWork }: HeroProps) {
  const { t } = useLanguage();
  const [bookCallOpen, setBookCallOpen] = useState(false);
  const [calFailed, setCalFailed] = useState(false);

  useEffect(() => {
    const win = window;
    const calScriptUrl = 'https://app.cal.com/embed/embed.js';

    if (!win.Cal) {
      const calStub: CalGlobalApi = function (...args: unknown[]) {
        if (!calStub.loaded) {
          calStub.ns = {};
          calStub.q = calStub.q || [];
          const script = document.createElement('script');
          script.src = calScriptUrl;
          script.async = true;
          script.onerror = () => setCalFailed(true);
          document.head.appendChild(script);
          calStub.loaded = true;
        }
        if (args[0] === 'init') {
          const api: CalNamespaceApi = function (...nsArgs: unknown[]) {
            api.q = api.q || [];
            api.q.push(nsArgs);
          };
          api.q = [];
          const namespace = args[1];
          if (typeof namespace === 'string') {
            calStub.ns = calStub.ns || {};
            calStub.ns[namespace] = calStub.ns[namespace] || api;
            calStub.ns[namespace].q = calStub.ns[namespace].q || [];
            calStub.ns[namespace].q.push(args);
            calStub.q = calStub.q || [];
            calStub.q.push(['initNamespace', namespace]);
          } else {
            calStub.q = calStub.q || [];
            calStub.q.push(args);
          }
          return;
        }
        calStub.q = calStub.q || [];
        calStub.q.push(args);
      };
      win.Cal = calStub;
    }

    win.Cal('init', '30min', { origin: 'https://app.cal.com' });
    win.Cal.config = win.Cal.config || {};
    win.Cal.config.forwardQueryParams = true;
    win.Cal.ns?.['30min']?.('ui', {
      hideEventTypeDetails: false,
      layout: 'month_view',
    });
  }, []);

  const handleBookCall = () => {
    const calNs = window.Cal?.ns?.['30min'];
    if (!calFailed && calNs) {
      calNs('modal', {
        calLink: 'nanlyan-longs-3c0pnx/30min',
        config: {
          layout: 'month_view',
          useSlotsViewOnSmallScreen: 'true',
        },
      });
    } else {
      setBookCallOpen(true);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full flex flex-col justify-end pt-28 pb-12 md:pb-16 overflow-hidden"
    >
      <Showreel />

      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Primary Editorial Identity & Headline */}
          <div className="lg:col-span-8 space-y-5 md:space-y-6 animate-fade-slide-up">
            {/* Editorial Metadata Line (unboxed, clean typographic separators) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-[13px] font-mono-tabular tracking-wider text-zinc-300">
              <span className="text-[#F4F3EF] font-medium">NANYLAN</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span>{t.hero.experienceLabel}</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="text-zinc-400">{t.hero.locationLabel}</span>
            </div>

            {/* Oversized Bold Display Headline */}
            <h1 className="font-display font-extrabold text-[clamp(2.5rem,6.4vw,5.5rem)] leading-[0.94] tracking-[-0.03em] text-[#F4F3EF] max-w-4xl">
              {t.hero.headline}
            </h1>

            {/* Continuously Rotating Professional Title */}
            <div className="pt-1">
              <AnimatedTitles titles={t.hero.rotatingTitles} />
            </div>

            {/* Supporting Introduction */}
            <p className="text-base md:text-lg text-zinc-300 max-w-xl leading-relaxed pt-1">
              {t.hero.intro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#E5A93C] text-[#080809] font-display text-xs md:text-sm font-bold tracking-[0.12em] uppercase hover:bg-[#f0ba59] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C]"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowDown
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </button>

              <button
                type="button"
                onClick={handleBookCall}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-white/25 bg-[#080809]/45 text-[#F4F3EF] font-display text-xs md:text-sm font-bold tracking-[0.12em] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C]"
              >
                <Calendar aria-hidden="true" className="w-4 h-4" />
                <span>{t.hero.bookCallCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <BookCallModal open={bookCallOpen} onClose={() => setBookCallOpen(false)} />
    </section>
  );
}
