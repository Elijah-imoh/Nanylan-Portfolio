import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { resumeData } from '../data/resume';
import { useLanguage } from '../i18n/LanguageContext';
import { LagosClock } from './LagosClock';
import { LanguageSwitcher } from './LanguageSwitcher';

export type NavActiveItem = 'home' | 'work';

interface NavbarProps {
  activeNav: NavActiveItem;
  onNavigateHome: () => void;
  onNavigateWork: () => void;
}

export function Navbar({
  activeNav,
  onNavigateHome,
  onNavigateWork,
}: NavbarProps) {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  const navItems: { id: 'home' | 'resume' | 'work'; label: string; onClick?: () => void }[] = [
    { id: 'home', label: t.nav.home, onClick: onNavigateHome },
    { id: 'resume', label: t.nav.resume },
    { id: 'work', label: t.nav.work, onClick: onNavigateWork },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        mobileMenuOpen
          ? 'bg-[#080809]/92 backdrop-blur-xl'
          : scrolled
            ? 'bg-[#080809]/50 backdrop-blur-xl backdrop-saturate-150'
            : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-6 lg:gap-12 uppercase">
        {/* Left: Clean Typographic Wordmark + Live Lagos Clock */}
        <div className="flex items-center h-9 gap-3 sm:gap-5 min-w-0">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(onNavigateHome);
            }}
            className="inline-flex items-center h-9 font-display text-lg md:text-xl leading-none font-extrabold tracking-[0.14em] text-[#F4F3EF] hover:text-[#E5A93C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C]"
            aria-label="NANYLAN Home"
          >
            NANYLAN
          </a>
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center h-9 leading-none text-white/25"
          >
            /
          </span>
          <LagosClock />
        </div>

        {/* Right: Language Selector + Spacious Divider + Desktop Navigation (Home, Resume, Work) */}
        <div className="hidden md:flex items-center h-9 gap-8 lg:gap-12 shrink-0">
          <LanguageSwitcher />
          <nav aria-label="Primary Navigation" className="flex items-center h-9 gap-7 lg:gap-10">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            const sharedClasses = `relative inline-flex items-center h-9 text-sm leading-none font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C] ${
              isActive
                ? 'text-[#F4F3EF]'
                : 'text-zinc-400 hover:text-[#F4F3EF]'
            }`;
            const underline = (
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0.5 h-[2px] bg-[#E5A93C] transition-transform duration-200 origin-left ${
                  isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            );

            if (item.id === 'resume') {
              return (
                <a
                  key={item.id}
                  href={resumeData.cv.fileUrl}
                  download={resumeData.cv.fileName}
                  onClick={() => setMobileMenuOpen(false)}
                  className={sharedClasses}
                >
                  {item.label}
                  {underline}
                </a>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => item.onClick && handleLinkClick(item.onClick)}
                aria-current={isActive ? 'page' : undefined}
                className={sharedClasses}
              >
                {item.label}
                {underline}
              </button>
            );
          })}
          </nav>
        </div>

        {/* Mobile Menu Trigger (>= 44px touch target) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#F4F3EF] hover:text-[#E5A93C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-white/10 bg-[#080809] px-6 py-4 flex flex-col gap-1"
        >
          <div className="pb-3 mb-1 border-b border-white/[0.06]">
            <LanguageSwitcher />
          </div>
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            const mobileClasses = `w-full text-left py-3 px-2 text-base font-medium tracking-wide flex items-center justify-between border-b border-white/[0.06] last:border-b-0 transition-colors cursor-pointer ${
              isActive ? 'text-[#E5A93C]' : 'text-zinc-300 hover:text-[#F4F3EF]'
            }`;

            if (item.id === 'resume') {
              return (
                <a
                  key={item.id}
                  href={resumeData.cv.fileUrl}
                  download={resumeData.cv.fileName}
                  onClick={() => setMobileMenuOpen(false)}
                  className={mobileClasses}
                >
                  <span>{item.label}</span>
                </a>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => item.onClick && handleLinkClick(item.onClick)}
                aria-current={isActive ? 'page' : undefined}
                className={mobileClasses}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="font-mono-tabular text-xs text-[#E5A93C]">{t.nav.activeLabel}</span>
                )}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
