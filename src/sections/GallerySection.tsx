// ============================================
// GALLERY SECTION - "Dentro il nostro atelier"
// Griglia editoriale asimmetrica con i crop foto.
// Desktop: grid-cols-12; mobile: scroll orizzontale snap (niente GSAP).
// Parallax leggero (scrub, ±30px) solo sulle due foto grandi.
// ============================================

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/SectionHeading';
import PhotoCard from '@/components/PhotoCard';
import useReveal from '@/hooks/useReveal';
import { prefersReducedMotion } from '@/hooks/useLenis';

gsap.registerPlugin(ScrollTrigger);

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  span: string;
  aspect?: string;
  parallax?: boolean;
}

const ITEMS: GalleryItem[] = [
  {
    src: 'images/foto-barber-1.jpg',
    alt: 'La zona barber con poltrone e specchiere grigie',
    caption: 'La zona barber',
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
    parallax: true,
  },
  {
    src: 'images/foto-estetica-2.jpg',
    alt: 'La cabina estetica con lettino e carrello trattamenti',
    caption: 'La cabina estetica',
    span: 'lg:col-span-5',
  },
  {
    src: 'images/foto-estetica-3.jpg',
    alt: 'Dettaglio della postazione trattamenti viso',
    caption: 'Trattamenti viso',
    span: 'lg:col-span-4',
  },
  {
    src: 'images/foto-corridoio.jpg',
    alt: 'Il corridoio del salone verso le cabine',
    caption: 'Il corridoio',
    span: 'lg:col-span-4',
  },
  {
    src: 'images/foto-estetica-4.jpg',
    alt: 'La zona relax con lettini bianchi',
    caption: 'La zona relax',
    span: 'lg:col-span-4',
    parallax: true,
  },
];

const GallerySection = () => {
  const sectionRef = useReveal<HTMLElement>();
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Parallax leggero sulle foto marcate (max ±30px), disattivato con reduced-motion
  useEffect(() => {
    if (!parallaxRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      parallaxRef.current
        ?.querySelectorAll<HTMLElement>('[data-parallax]')
        .forEach(el => {
          gsap.fromTo(
            el,
            { y: -15 },
            {
              y: 15,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        });
    }, parallaxRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="salone" ref={sectionRef} className="bg-creamDeep py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="IL SALONE"
          title={
            <>
              Dentro il nostro <em className="italic text-gold">atelier</em>
            </>
          }
        />

        {/* Desktop: griglia asimmetrica — Mobile: scroll orizzontale snap */}
        <div
          ref={parallaxRef}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-12 lg:gap-8 lg:overflow-visible lg:pb-0"
        >
          {ITEMS.map(item => (
            <div
              key={item.src}
              data-reveal-item
              className={`w-[80%] flex-shrink-0 snap-center lg:w-auto ${item.span}`}
            >
              <div data-parallax={item.parallax ? '' : undefined} className="will-change-transform">
                <PhotoCard
                  src={item.src}
                  alt={item.alt}
                  caption={item.caption}
                  aspect={item.aspect ?? 'aspect-[4/3]'}
                  className="shadow-card rounded-2xl"
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-warmGray" data-reveal-item>
          <a href="#contatti" className="font-semibold text-goldDeep hover:underline">
            Vieni a trovarci →
          </a>
        </p>
      </div>
    </section>
  );
};

export default GallerySection;
