import { useEffect } from 'react';
import './index.css';
import useLenis from './hooks/useLenis';
import { siteConfig } from './config';
import Hero from './sections/Hero';
import AboutSection from './sections/AboutSection';
import TourSchedule from './sections/TourSchedule';
import ReviewsSection from './sections/ReviewsSection';
import Footer from './sections/Footer';

function App() {
  // Initialize Lenis smooth scrolling
  useLenis();

  useEffect(() => {
    // Set page title from config
    if (siteConfig.title) {
      document.title = siteConfig.title;
    }

    // Add viewport meta for better mobile experience
    const metaViewport = document.querySelector('meta[name="viewport"]');
    if (metaViewport) {
      metaViewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
  }, []);

  return (
    <main className="relative w-full min-h-screen bg-[#faf8f5] overflow-x-hidden">
      {/* Hero Section - Immersive landing */}
      <Hero />

      {/* About Section - Chi Siamo */}
      <AboutSection />

      {/* Services Section - Listino Prezzi */}
      <TourSchedule />

      {/* Reviews Section - Recensioni */}
      <ReviewsSection />

      {/* Footer Section - Contatti */}
      <Footer />
    </main>
  );
}

export default App;
