import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { resumeData } from '../data/resume';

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
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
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
    { id: 'home', label: 'Home', onClick: onNavigateHome },
    { id: 'resume', label: 'Resume' },
    { id: 'work', label: 'Work', onClick: onNavigateWork },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#080809]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#080809]/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-8 uppercase">
        {/* Left: Clean Typographic Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick(onNavigateHome);
          }}
          className="font-display text-lg md:text-xl font-extrabold tracking-[0.14em] text-[#F4F3EF] hover:text-[#E5A93C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C]"
          aria-label="NANYLAN Home"
        >
          NANYLAN
        </a>

        {/* Right: Desktop Navigation (Strictly 3 items: Home, Resume, Work) */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-9">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            const sharedClasses = `relative py-2 text-sm font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C] ${
              isActive
                ? 'text-[#F4F3EF]'
                : 'text-zinc-400 hover:text-[#F4F3EF]'
            }`;
            const underline = (
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#E5A93C] transition-transform duration-200 origin-left ${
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

        {/* Mobile Menu Trigger (>= 44px touch target) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
                  <span className="font-mono-tabular text-xs text-[#E5A93C]">Active</span>
                )}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
