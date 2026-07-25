// ============================================
// HERO - Editorial split (testo + composizione foto)
// Entrata a cascata una tantum (GSAP, solo route "/").
// CTA primaria -> /prenota (booking interno).
// ============================================

import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { Star } from 'lucide-react';
import { heroContent } from '@/config';
import { useAppState } from '@/state/AppStateContext';
import { assetUrl } from '@/lib/assets';
import { prefersReducedMotion } from '@/hooks/useLenis';

const Hero = () => {
  const { state } = useAppState();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!heroRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '[data-hero="eyebrow"]',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
        .fromTo(
          '[data-hero="title-line"]',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 },
          '-=0.45'
        )
        .fromTo(
          '[data-hero="subtitle"]',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.4'
        )
        .fromTo(
          '[data-hero="cta"]',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.45'
        )
        .fromTo(
          '[data-hero="badge"]',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.45'
        )
        .fromTo(
          '[data-hero="photo"]',
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 0.9, stagger: 0.12 },
          '-=0.9'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative w-full overflow-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-12 md:px-8 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
        {/* Testo */}
        <div className="lg:col-span-7">
          <span
            data-hero="eyebrow"
            className="mb-5 block font-mono text-[11px] uppercase tracking-[0.25em] text-goldDeep md:text-xs"
          >
            {heroContent.eyebrow}
          </span>

          <h1 className="font-display text-[13vw] leading-[0.95] text-ink sm:text-6xl md:text-7xl lg:text-8xl">
            <span data-hero="title-line" className="block">
              {heroContent.titleLead}
            </span>
            <span data-hero="title-line" className="block">
              <em className="italic text-gold">{heroContent.titleAccent}</em>
              {heroContent.titleTail}
            </span>
          </h1>

          <p
            data-hero="subtitle"
            className="mt-6 max-w-xl text-base leading-relaxed text-warmGray md:text-lg"
          >
            {heroContent.subtitle}
          </p>

          <div data-hero="cta" className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/prenota" className="btn-primary">
              {heroContent.ctaPrimary}
            </Link>
            <a href="#servizi" className="btn-secondary">
              {heroContent.ctaSecondary}
            </a>
          </div>

          {/* Badge rating */}
          <div
            data-hero="badge"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/90 px-4 py-2 backdrop-blur"
          >
            <Star className="h-4 w-4 fill-gold text-gold" />
            <span className="text-sm font-medium text-charcoal">
              {String(state.salon.rating).replace('.', ',')} · {state.salon.reviews} recensioni
            </span>
          </div>
        </div>

        {/* Composizione foto */}
        <div className="relative lg:col-span-5">
          <div data-hero="photo" className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[28px] shadow-card">
              <img
                src={assetUrl('images/foto-ingresso.jpg')}
                alt="L'ingresso del salone New Beauty Center Barby con colonne e palme"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
          <div
            data-hero="photo"
            className="absolute -bottom-8 -left-6 hidden w-44 -rotate-3 md:block lg:w-52"
          >
            <div className="aspect-square overflow-hidden rounded-2xl border-4 border-cream shadow-lift">
              <img
                src={assetUrl('images/foto-estetica-1.jpg')}
                alt="La cabina estetica con lettino bianco"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          {/* Orari rapidi */}
          <p className="mt-4 text-right font-mono text-[11px] uppercase tracking-[0.2em] text-warmGray lg:mt-6">
            {heroContent.quickHours}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
