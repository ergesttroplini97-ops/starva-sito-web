// ============================================
// SITE LAYOUT - Solo per la landing "/"
// Lenis + GSAP attivi SOLO qui, con cleanup completo in uscita.
// ============================================

import { useEffect } from 'react';
import { Outlet } from 'react-router';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useLenis from '@/hooks/useLenis';
import { siteConfig } from '@/config';
import SiteHeader from '@/components/SiteHeader';

const SiteLayout = () => {
  // Smooth scroll Lenis + integrazione GSAP ScrollTrigger (con cleanup)
  useLenis();

  useEffect(() => {
    if (siteConfig.title) {
      document.title = siteConfig.title;
    }

    // Cleanup di sicurezza: uscendo dalla landing distruggi eventuali
    // ScrollTrigger rimasti attivi.
    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-cream">
      <SiteHeader />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default SiteLayout;
