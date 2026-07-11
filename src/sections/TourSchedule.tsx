import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Scissors, Clock, Calendar, Sparkles } from 'lucide-react';
import { tourScheduleConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const TourSchedule = () => {
  // Null check: if config is empty, do not render
  if (tourScheduleConfig.tourDates.length === 0 && !tourScheduleConfig.sectionTitle) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => setIsVisible(true),
    });

    scrollTriggerRef.current = st;

    return () => {
      st.kill();
    };
  }, []);

  useEffect(() => {
    if (!isVisible || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.tour-item') || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isVisible]);

  const SERVICES = tourScheduleConfig.tourDates;

  // Group services by category
  const categories = [
    { name: 'Taglio e Piega', services: SERVICES.filter(s => ['Piega Corta', 'Piega Media', 'Taglio Donna'].some(k => s.city.includes(k))) },
    { name: 'Colore e Trattamenti', services: SERVICES.filter(s => ['Colore', 'Shatush', 'Balayage'].some(k => s.city.includes(k))) },
    { name: 'Estetica e Unghie', services: SERVICES.filter(s => ['Manicure', 'Semipermanente'].some(k => s.city.includes(k))) },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#f8e8e8] py-20 overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-[#d4af37]/10 rounded-full blur-3xl" />

      {/* Rotating decorative element */}
      {tourScheduleConfig.vinylImage && (
        <div className="absolute top-20 right-10 w-32 h-32 md:w-48 md:h-48 z-10 opacity-20">
          <div className="w-full h-full rounded-full border-4 border-[#d4af37]/30 animate-spin-slow flex items-center justify-center">
            <Sparkles className="w-12 h-12 text-[#d4af37]/50" />
          </div>
        </div>
      )}

      {/* Content container */}
      <div ref={contentRef} className="relative z-20 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="font-mono-custom text-xs text-[#d4af37] uppercase tracking-[0.3em] mb-4 block">
            {tourScheduleConfig.sectionLabel}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#1a1a1a] mb-6">
            {tourScheduleConfig.sectionTitle}
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto" />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Service preview */}
          {SERVICES.length > 0 && (
            <div className="hidden lg:flex lg:items-center">
              <div className="sticky top-32 w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={SERVICES[activeService]?.image}
                  alt={SERVICES[activeService]?.city}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />

                {/* Service info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#1a1a1a] to-transparent">
                  <p className="font-display text-2xl text-white">
                    {SERVICES[activeService]?.city}
                  </p>
                  <p className="font-mono-custom text-sm text-white/70">
                    {SERVICES[activeService]?.venue}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Right: Services list */}
          <div className="space-y-8">
            {categories.map((category, catIndex) => (
              <div key={catIndex}>
                <h3 className="font-display text-xl text-[#1a1a1a] mb-4 flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-[#d4af37]" />
                  {category.name}
                </h3>
                <div className="space-y-3">
                  {category.services.map((service) => {
                    const globalIndex = SERVICES.findIndex(s => s.id === service.id);

                    return (
                      <div
                        key={service.id}
                        className="tour-item group relative p-5 rounded-xl bg-white shadow-sm border border-[#f0e6e6] hover:shadow-md transition-all duration-300 cursor-pointer"
                        onMouseEnter={() => setActiveService(globalIndex)}
                      >
                        <div className="flex items-center justify-between">
                          {/* Service name */}
                          <div className="flex-grow">
                            <span className="font-medium text-[#1a1a1a]">
                              {service.city}
                            </span>
                          </div>

                          {/* Price */}
                          <div className="flex items-center gap-4">
                            <span className="font-display text-xl text-[#d4af37]">
                              {service.venue}
                            </span>
                            <a
                              href="https://www.treatwell.it"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-4 py-2 bg-[#d4af37] text-white rounded-full text-sm font-medium hover:bg-[#c4a030] transition-colors"
                            >
                              <Calendar className="w-4 h-4" />
                              <span>{tourScheduleConfig.buyButtonText}</span>
                            </a>
                          </div>
                        </div>

                        {/* Hover indicator */}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-[#d4af37] rounded-full group-hover:h-8 transition-all duration-300" />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Opening hours */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-[#f0e6e6]">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-[#d4af37]" />
            <h3 className="font-display text-xl text-[#1a1a1a]">Orari di Apertura</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-between items-center py-3 border-b border-[#f0e6e6]">
              <span className="text-[#6b6b6b]">Lunedì - Venerdì</span>
              <span className="font-medium text-[#1a1a1a]">09:45 - 20:00</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-[#f0e6e6]">
              <span className="text-[#6b6b6b]">Sabato</span>
              <span className="font-medium text-rose-500">Chiuso</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-[#f0e6e6] md:border-b-0">
              <span className="text-[#6b6b6b]">Domenica</span>
              <span className="font-medium text-rose-500">Chiuso</span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="font-mono-custom text-sm text-[#6b6b6b] mb-4">
            {tourScheduleConfig.bottomNote}
          </p>
          <a
            href="https://www.treatwell.it"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#d4af37] text-white font-medium text-sm uppercase tracking-wider rounded-full hover:bg-[#c4a030] transition-colors shadow-lg hover:shadow-xl"
          >
            <Calendar className="w-5 h-5" />
            {tourScheduleConfig.bottomCtaText}
          </a>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />
    </section>
  );
};

export default TourSchedule;
