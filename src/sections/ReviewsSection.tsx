import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  text: string;
  service: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: 'Maria R.',
    rating: 5,
    date: '2 settimane fa',
    text: 'Ambiente pulito, staff cordiale e professionale. Sono sempre soddisfatta del risultato! La mia parrucchiera di fiducia ormai da anni.',
    service: 'Taglio e Colore',
  },
  {
    id: 2,
    name: 'Laura B.',
    rating: 5,
    date: '1 mese fa',
    text: 'Ho fatto lo shatush e sono rimasta stupita dal risultato. Colore naturale e luminoso, esattamente come lo volevo. Consigliatissimo!',
    service: 'Shatush',
  },
  {
    id: 3,
    name: 'Giulia M.',
    rating: 5,
    date: '3 settimane fa',
    text: 'Professionalità e cortesia al top. La semipermanente è durata perfettamente per settimane. Tornerò sicuramente!',
    service: 'Semipermanente',
  },
  {
    id: 4,
    name: 'Anna P.',
    rating: 5,
    date: '2 mesi fa',
    text: 'Un salone accogliente dove ti senti subito a tuo agio. Le ragazze sono competenti e ti consigliano sempre al meglio.',
    service: 'Piega',
  },
  {
    id: 5,
    name: 'Silvia T.',
    rating: 5,
    date: '1 settimana fa',
    text: 'Finalmente ho trovato un salone che capisce esattamente cosa voglio. Il balayage è venuto perfetto!',
    service: 'Balayage',
  },
  {
    id: 6,
    name: 'Elena C.',
    rating: 5,
    date: '1 mese fa',
    text: 'Servizio impeccabile, prezzi onesti e personale gentilissimo. Il mio posto fisso per la cura dei capelli!',
    service: 'Taglio Donna',
  },
];

const ReviewsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollTriggerRefs = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header animation
      if (headerRef.current) {
        const st = ScrollTrigger.create({
          trigger: headerRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              headerRef.current,
              { y: 40, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
            );
          },
          once: true,
        });
        scrollTriggerRefs.current.push(st);
      }

      // Carousel animation
      if (carouselRef.current) {
        const st = ScrollTrigger.create({
          trigger: carouselRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              carouselRef.current,
              { y: 50, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
            );
          },
          once: true,
        });
        scrollTriggerRefs.current.push(st);
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      scrollTriggerRefs.current.forEach(st => st.kill());
      scrollTriggerRefs.current = [];
    };
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(reviews.length / 3));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.ceil(reviews.length / 3)) % Math.ceil(reviews.length / 3));
  };

  const visibleReviews = reviews.slice(currentIndex * 3, currentIndex * 3 + 3);

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-[#f8e8e8] overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-[#d4af37]/20 rounded-full" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-[#d4af37]/20 rounded-full" />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-[#d4af37]/40 rounded-full" />
      <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-[#d4af37]/30 rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div ref={headerRef} className="text-center mb-16 will-change-transform">
          <span className="font-mono-custom text-xs text-[#d4af37] uppercase tracking-[0.3em] mb-4 block">
            Recensioni
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#1a1a1a] mb-6">
            Cosa Dicono le Nostre <span className="text-[#d4af37]">Clienti</span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mb-6" />
          <p className="text-[#6b6b6b] max-w-2xl mx-auto">
            La soddisfazione delle nostre clienti è la nostra migliore pubblicità. 
            Ecco alcune delle recensioni che ci hanno lasciato.
          </p>
        </div>

        {/* Rating summary */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16">
          <div className="flex items-center gap-4 bg-white rounded-2xl px-8 py-6 shadow-sm">
            <div className="text-center">
              <span className="font-display text-5xl text-[#d4af37]">4.9</span>
              <div className="flex gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#d4af37] fill-[#d4af37]" />
                ))}
              </div>
            </div>
            <div className="h-12 w-px bg-[#e8d5d5]" />
            <div>
              <p className="font-medium text-[#1a1a1a]">Valutazione Media</p>
              <p className="text-sm text-[#6b6b6b]">Basata su 500+ recensioni</p>
            </div>
          </div>

          {/* Platform badges */}
          <div className="flex gap-4">
            <div className="bg-white rounded-xl px-6 py-4 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 bg-[#00af87] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <div>
                <p className="text-xs text-[#6b6b6b]">Su Treatwell</p>
                <p className="font-medium text-[#1a1a1a]">4.9 ★</p>
              </div>
            </div>
            <div className="bg-white rounded-xl px-6 py-4 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 bg-[#4285f4] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <div>
                <p className="text-xs text-[#6b6b6b]">Su Google</p>
                <p className="font-medium text-[#1a1a1a]">4.8 ★</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews carousel */}
        <div ref={carouselRef} className="relative will-change-transform">
          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#1a1a1a] hover:bg-[#d4af37] hover:text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#1a1a1a] hover:bg-[#d4af37] hover:text-white transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Reviews grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8">
            {visibleReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#f0e6e6] hover:shadow-lg transition-shadow"
              >
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-[#d4af37]/30 mb-4" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#d4af37] fill-[#d4af37]" />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-[#1a1a1a] leading-relaxed mb-6">
                  "{review.text}"
                </p>

                {/* Reviewer info */}
                <div className="flex items-center justify-between pt-4 border-t border-[#f0e6e6]">
                  <div>
                    <p className="font-medium text-[#1a1a1a]">{review.name}</p>
                    <p className="text-xs text-[#6b6b6b]">{review.date}</p>
                  </div>
                  <span className="text-xs bg-[#f8e8e8] text-[#d4af37] px-3 py-1 rounded-full">
                    {review.service}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(Math.ceil(reviews.length / 3))].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === currentIndex ? 'bg-[#d4af37] w-6' : 'bg-[#d4af37]/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-[#6b6b6b] mb-4">Hai già visitato il nostro salone?</p>
          <a
            href="https://www.treatwell.it"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#d4af37] text-white font-medium text-sm uppercase tracking-wider rounded-full hover:bg-[#c4a030] transition-colors"
          >
            <Star className="w-4 h-4" />
            Lascia una Recensione
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
