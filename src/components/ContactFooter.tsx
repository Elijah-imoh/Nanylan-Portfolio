import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface LetterState {
  el: HTMLSpanElement | null;
  y: number;
  s: number;
  ty: number;
  ts: number;
}

const RADIUS = 280;
const LIFT = 34;
const GROW = 0.06;

export function ContactFooter() {
  const { t } = useLanguage();
  const footerRef = useRef<HTMLElement | null>(null);
  const lettersRef = useRef<LetterState[]>([]);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const brandLetters = Array.from(siteConfig.brandName);

  useEffect(() => {
    const checkPastHero = () => {
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        setShowBackToTop(heroEl.getBoundingClientRect().bottom <= 80);
      } else {
        setShowBackToTop(window.scrollY > window.innerHeight * 0.85);
      }
    };

    checkPastHero();
    window.addEventListener('scroll', checkPastHero, { passive: true });
    window.addEventListener('resize', checkPastHero);
    return () => {
      window.removeEventListener('scroll', checkPastHero);
      window.removeEventListener('resize', checkPastHero);
    };
  }, []);

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      kick();
    };
    motionQuery.addEventListener('change', handleMotionChange);

    let mx: number | null = null;
    let my: number | null = null;
    let running = false;
    let rafId = 0;

    const setTargets = () => {
      lettersRef.current.forEach((letter) => {
        const el = letter.el;
        if (!el) return;
        const rect = el.getBoundingClientRect();

        if (mx === null || my === null) {
          el.style.setProperty('--lx', '-999px');
          el.style.setProperty('--ly', '-999px');
          letter.ty = 0;
          letter.ts = 1;
          return;
        }

        el.style.setProperty('--lx', `${mx - rect.left}px`);
        el.style.setProperty('--ly', `${my - rect.top}px`);

        if (reducedMotion) {
          letter.ty = 0;
          letter.ts = 1;
          return;
        }

        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(mx - cx, my - cy);
        const k = Math.max(0, 1 - dist / RADIUS);
        const eased = k * k * (3 - 2 * k);

        letter.ty = -LIFT * eased;
        letter.ts = 1 + GROW * eased;
      });
    };

    const tick = () => {
      let moving = false;
      lettersRef.current.forEach((letter) => {
        const el = letter.el;
        if (!el) return;
        letter.y += (letter.ty - letter.y) * 0.14;
        letter.s += (letter.ts - letter.s) * 0.14;

        if (
          Math.abs(letter.ty - letter.y) > 0.05 ||
          Math.abs(letter.ts - letter.s) > 0.0005
        ) {
          moving = true;
        }

        el.style.transform = `translateY(${letter.y.toFixed(2)}px) scale(${letter.s.toFixed(4)})`;
      });

      if (moving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const kick = () => {
      setTargets();
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      kick();
    };

    const handlePointerLeave = () => {
      mx = null;
      my = null;
      kick();
    };

    const handleScroll = () => {
      if (mx !== null) kick();
    };

    footerEl.addEventListener('pointermove', handlePointerMove);
    footerEl.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', kick);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      footerEl.removeEventListener('pointermove', handlePointerMove);
      footerEl.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', kick);
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative overflow-hidden border-t border-white/10 bg-[var(--footer-bg)] text-[var(--footer-text)]"
    >
      {/* Top Row: Direct Contact & Channels */}
      <div className="max-w-[1240px] mx-auto px-8 pt-14 md:pt-[72px] grid grid-cols-1 md:grid-cols-2 gap-9 md:gap-12">
        {/* Direct Contact */}
        <div>
          <div className="font-mono-tabular text-[0.72rem] tracking-[0.16em] uppercase text-[var(--footer-label)] mb-3.5">
            {t.footer.directContact}
          </div>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-[var(--footer-text)] no-underline text-[0.95rem] transition-colors duration-200 hover:text-[var(--accent)] focus-visible:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4 focus-visible:rounded-[2px]"
          >
            {siteConfig.contact.email}
          </a>
        </div>

        {/* Column 3: Channels */}
        <div>
          <div className="font-mono-tabular text-[0.72rem] tracking-[0.16em] uppercase text-[var(--footer-label)] mb-3.5">
            {t.footer.channels}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {siteConfig.contact.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-[var(--footer-text)] no-underline text-[0.95rem] transition-colors duration-200 hover:text-[var(--accent)] focus-visible:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4 focus-visible:rounded-[2px]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Copyright */}
      <div className="max-w-[1240px] mx-auto mt-12 md:mt-[72px] px-8 flex flex-wrap justify-between items-center gap-4 font-mono-tabular text-[0.75rem] text-[var(--footer-label)]">
        <span>{t.footer.copyright}</span>
      </div>

      {/* Floating Accessible Back-to-Top Button (visible once scrolled past hero) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={t.footer.backToTop}
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        className={`group fixed bottom-6 right-6 z-30 inline-flex items-center gap-2.5 px-4 py-2.5 min-h-[44px] bg-[#111113]/95 backdrop-blur-md border border-white/15 font-mono-tabular text-[0.72rem] tracking-[0.14em] uppercase text-[var(--footer-text)] cursor-pointer transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:border-[var(--accent)] focus-visible:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4 whitespace-nowrap ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <span>{t.footer.backToTop}</span>
        <svg
          width="12"
          height="14"
          viewBox="0 0 12 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:-translate-y-[3px]"
        >
          <path d="M6 13V2M1.5 6.5 6 2l4.5 4.5" />
        </svg>
      </button>

      {/* Giant Wordmark (not cropped at bottom so the foot of the L is visible) */}
      <div aria-hidden="true" className="footer-wm-wrap">
        <div className="footer-wm">
          {brandLetters.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              ref={(el) => {
                if (!lettersRef.current[idx]) {
                  lettersRef.current[idx] = { el, y: 0, s: 1, ty: 0, ts: 1 };
                } else {
                  lettersRef.current[idx].el = el;
                }
              }}
              className="footer-wm-letter"
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
