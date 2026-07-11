import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Heart, Award, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRefs = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Content fade in
      if (contentRef.current) {
        const st = ScrollTrigger.create({
          trigger: contentRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              contentRef.current,
              { y: 50, opacity: 0 },
              { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
            );
          },
          once: true,
        });
        scrollTriggerRefs.current.push(st);
      }

      // Image parallax
      if (imageRef.current) {
        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            if (imageRef.current) {
              gsap.set(imageRef.current, {
                y: self.progress * 50 - 25,
              });
            }
          },
        });
        scrollTriggerRefs.current.push(st);
      }

      // Stats animation
      if (statsRef.current) {
        const st = ScrollTrigger.create({
          trigger: statsRef.current,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(
              statsRef.current?.children || [],
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out' }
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

  const features = [
    {
      icon: Sparkles,
      title: 'Professionalità',
      description: 'Staff qualificato e sempre aggiornato sulle ultime tendenze',
    },
    {
      icon: Heart,
      title: 'Passione',
      description: 'Amiamo il nostro lavoro e lo facciamo con dedizione',
    },
    {
      icon: Award,
      title: 'Qualità',
      description: 'Prodotti premium per risultati eccellenti',
    },
    {
      icon: Clock,
      title: 'Puntualità',
      description: 'Rispettiamo i tuoi impegni con orari precisi',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-[#faf8f5] overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#f8e8e8] rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#f8e8e8] rounded-full blur-3xl opacity-50 translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="font-mono-custom text-xs text-[#d4af37] uppercase tracking-[0.3em] mb-4 block">
            Chi Siamo
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#1a1a1a] mb-6">
            Il Tuo Rifugio di <span className="text-[#d4af37]">Bellezza</span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto" />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Image */}
          <div ref={imageRef} className="relative will-change-transform">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg"
                alt="New Beauty Center Barby - Interno salone"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6">
              <div className="text-center">
                <span className="font-display text-4xl text-[#d4af37]">4.9</span>
                <div className="flex justify-center gap-1 my-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-[#d4af37] fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-[#6b6b6b]">500+ Recensioni</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="will-change-transform">
            <h3 className="font-display text-2xl md:text-3xl text-[#1a1a1a] mb-6">
              Un Ambiente Accogliente e Professionale
            </h3>
            <p className="text-[#6b6b6b] leading-relaxed mb-6">
              Benvenuta nel <strong className="text-[#1a1a1a]">New Beauty Center Barby</strong>, il tuo salone di bellezza di fiducia a Peschiera Borromeo. Da anni ci prendiamo cura della bellezza delle nostre clienti con passione, professionalità e attenzione ai dettagli.
            </p>
            <p className="text-[#6b6b6b] leading-relaxed mb-8">
              Il nostro team di esperti è sempre aggiornato sulle ultime tendenze e tecniche per offrirti servizi di altissima qualità. Dalla piega perfetta al colore dei sogni, dalla manicure impeccabile ai trattamenti estetici rilassanti: qui troverai tutto ciò di cui hai bisogno per sentirti bella e coccolata.
            </p>

            {/* Features grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm border border-[#f0e6e6] hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-full bg-[#f8e8e8] flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1a1a1a] text-sm mb-1">{feature.title}</h4>
                    <p className="text-xs text-[#6b6b6b]">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '10+', label: 'Anni di Esperienza' },
            { value: '5000+', label: 'Clienti Soddisfatte' },
            { value: '50+', label: 'Servizi Offerti' },
            { value: '4.9', label: 'Rating Medio' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-sm border border-[#f0e6e6]"
            >
              <span className="font-display text-3xl md:text-4xl text-[#d4af37] block mb-2">
                {stat.value}
              </span>
              <span className="text-sm text-[#6b6b6b]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
