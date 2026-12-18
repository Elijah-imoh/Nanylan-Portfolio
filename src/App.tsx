import { useState, useEffect, useCallback } from 'react';
import { Navbar, NavActiveItem } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWorks } from './components/SelectedWorks';
import { ContactFooter } from './components/ContactFooter';
import { siteConfig } from './data/siteConfig';

export default function App() {
  const [inWorksSection, setInWorksSection] = useState(false);

  useEffect(() => {
    document.title = `${siteConfig.brandName} — ${siteConfig.professionalTitle} | Film, Broadcast & Aerial`;
  }, []);

  useEffect(() => {
    if (window.location.hash === '#selected-works') {
      window.setTimeout(() => {
        document.getElementById('selected-works')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }

    const handleScroll = () => {
      const worksEl = document.getElementById('selected-works');
      if (!worksEl) return;
      const rect = worksEl.getBoundingClientRect();
      setInWorksSection(rect.top <= window.innerHeight * 0.45);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateHome = useCallback(() => {
    if (window.location.hash !== '#home') {
      window.history.pushState(null, '', '#home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateWork = useCallback(() => {
    window.history.pushState(null, '', '#selected-works');
    const worksEl = document.getElementById('selected-works');
    if (worksEl) {
      worksEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const activeNav: NavActiveItem = inWorksSection ? 'work' : 'home';

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#080809] text-[#F4F3EF]">
      <Navbar
        activeNav={activeNav}
        onNavigateHome={navigateHome}
        onNavigateWork={navigateWork}
      />

      <main className="flex-1">
        <div className="animate-fade-slide-up">
          <Hero onExploreWork={navigateWork} />
          <SelectedWorks />
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}
