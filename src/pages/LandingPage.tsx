// ============================================
// LANDING PAGE - composizione sezioni della vetrina "/"
// ============================================

import Hero from '@/sections/Hero';
import ServicesMenu from '@/sections/ServicesMenu';
import TeamSection from '@/sections/TeamSection';
import GallerySection from '@/sections/GallerySection';
import ReviewsSection from '@/sections/ReviewsSection';
import ContactSection from '@/sections/ContactSection';
import Footer from '@/sections/Footer';

const LandingPage = () => (
  <>
    <Hero />
    <ServicesMenu />
    <TeamSection />
    <GallerySection />
    <ReviewsSection />
    <ContactSection />
    <Footer />
  </>
);

export default LandingPage;
