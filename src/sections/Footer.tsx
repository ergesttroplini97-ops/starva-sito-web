import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Facebook, Mail, Phone, MapPin, ExternalLink, Send, Clock, Star } from 'lucide-react';
import { footerConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  // Null check: if config is empty, do not render
  if (!footerConfig.brandName && !footerConfig.heroTitle && footerConfig.socialLinks.length === 0) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const scrollTriggerRefs = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax title effect
      if (titleRef.current && portraitRef.current) {
        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            if (titleRef.current) {
              // Title moves faster than portrait
              gsap.set(titleRef.current, {
                y: -self.progress * 100,
              });
            }
          },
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

  const handleContactClick = () => {
    if (footerConfig.subscribeAlertMessage) {
      alert(footerConfig.subscribeAlertMessage);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-[#faf8f5] overflow-hidden"
    >
      {/* Hero portrait section */}
      <div className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background portrait */}
        <div
          ref={portraitRef}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative w-full max-w-3xl aspect-[16/9] mx-auto">
            <img
              src={footerConfig.portraitImage}
              alt={footerConfig.portraitAlt}
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#faf8f5] via-transparent to-transparent rounded-2xl" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/50 via-transparent to-transparent opacity-50 rounded-2xl" />
          </div>
        </div>

        {/* Parallax title overlay */}
        <div
          ref={titleRef}
          className="relative z-10 text-center will-change-transform"
        >
          <h2 className="font-display text-[12vw] md:text-[10vw] text-[#1a1a1a] leading-none tracking-tight">
            {footerConfig.heroTitle}
          </h2>
          <p className="font-mono-custom text-lg text-[#6b6b6b] uppercase tracking-[0.5em] mt-4">
            {footerConfig.heroSubtitle}
          </p>
        </div>

        {/* Salon name */}
        <div className="absolute bottom-20 left-12 z-20">
          <p className="font-mono-custom text-xs text-[#6b6b6b] uppercase tracking-wider mb-2">
            {footerConfig.artistLabel}
          </p>
          <h3 className="font-display text-4xl text-[#1a1a1a]">{footerConfig.artistName}</h3>
          <p className="font-mono-custom text-sm text-[#d4af37]">{footerConfig.artistSubtitle}</p>
        </div>
      </div>

      {/* Footer content */}
      <div className="relative bg-[#faf8f5] py-20 px-6 md:px-12">
        {/* Top divider */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />

        <div className="max-w-7xl mx-auto">
          {/* Contact Form Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <span className="font-mono-custom text-xs text-[#d4af37] uppercase tracking-[0.3em] mb-4 block">
                Contattaci
              </span>
              <h3 className="font-display text-3xl md:text-4xl text-[#1a1a1a] mb-4">
                Prenota il Tuo Appuntamento
              </h3>
              <p className="text-[#6b6b6b] max-w-xl mx-auto">
                Compila il form qui sotto e ti risponderemo al più presto per confermare la tua prenotazione.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#f0e6e6]">
                {formSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Star className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h4 className="font-display text-xl text-[#1a1a1a] mb-2">Grazie!</h4>
                    <p className="text-[#6b6b6b]">Ti contatteremo presto per confermare la tua prenotazione.</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-[#1a1a1a] mb-2">Nome e Cognome</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Il tuo nome"
                        className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e8d5d5] rounded-xl text-[#1a1a1a] placeholder:text-[#6b6b6b]/50 focus:outline-none focus:border-[#d4af37] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1a1a1a] mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="La tua email"
                        className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e8d5d5] rounded-xl text-[#1a1a1a] placeholder:text-[#6b6b6b]/50 focus:outline-none focus:border-[#d4af37] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1a1a1a] mb-2">Messaggio</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Descrivi il servizio che desideri..."
                        className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e8d5d5] rounded-xl text-[#1a1a1a] placeholder:text-[#6b6b6b]/50 focus:outline-none focus:border-[#d4af37] transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#d4af37] text-white font-medium text-sm uppercase tracking-wider rounded-full hover:bg-[#c4a030] transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Invia Richiesta
                    </button>
                  </form>
                )}
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                {/* Quick booking */}
                <div className="bg-[#d4af37] rounded-2xl p-8 text-white">
                  <h4 className="font-display text-xl mb-4">Prenota su Treatwell</h4>
                  <p className="text-white/80 mb-6">
                    Prenota direttamente online attraverso Treatwell. Scegli il servizio, l'orario e conferma in pochi click!
                  </p>
                  <a
                    href="https://www.treatwell.it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#d4af37] rounded-full font-medium hover:bg-[#faf8f5] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Prenota Ora
                  </a>
                </div>

                {/* Contact details */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#f0e6e6]">
                  <h4 className="font-display text-lg text-[#1a1a1a] mb-6">Informazioni di Contatto</h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#f8e8e8] rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-[#d4af37]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#6b6b6b]">Indirizzo</p>
                        <p className="text-[#1a1a1a]">{footerConfig.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#f8e8e8] rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-[#d4af37]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#6b6b6b]">Telefono</p>
                        <a href={`tel:${footerConfig.phone}`} className="text-[#1a1a1a] hover:text-[#d4af37] transition-colors">
                          {footerConfig.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#f8e8e8] rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-[#d4af37]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#6b6b6b]">Email</p>
                        <a href={`mailto:${footerConfig.email}`} className="text-[#1a1a1a] hover:text-[#d4af37] transition-colors">
                          {footerConfig.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#f8e8e8] rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-[#d4af37]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#6b6b6b]">Orari</p>
                        <p className="text-[#1a1a1a]">Lun-Ven: 09:45 - 20:00</p>
                        <p className="text-rose-500 text-sm">Sab-Dom: Chiuso</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer grid - Main content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-[#d4af37]" />
                </div>
                <span className="font-display text-2xl text-[#1a1a1a]">{footerConfig.brandName}</span>
              </div>
              <p className="text-sm text-[#6b6b6b] leading-relaxed mb-6">
                {footerConfig.brandDescription}
              </p>
              {/* Social links */}
              <div className="flex gap-4">
                {footerConfig.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-[#e8d5d5] flex items-center justify-center text-[#6b6b6b] hover:text-[#d4af37] hover:border-[#d4af37] transition-colors"
                    aria-label={social.label}
                  >
                    {social.icon === 'facebook' ? <Facebook className="w-4 h-4" /> : <Instagram className="w-4 h-4" />}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display text-sm uppercase tracking-wider text-[#1a1a1a] mb-6">
                {footerConfig.quickLinksTitle}
              </h4>
              <ul className="space-y-3">
                {footerConfig.quickLinks.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => {
                        const sectionMap: Record<string, string> = {
                          'Chi Siamo': 'about',
                          'Servizi': 'services',
                          'Listino Prezzi': 'services',
                          'Recensioni': 'reviews',
                          'Contatti': 'contact',
                        };
                        const sectionId = sectionMap[link];
                        if (sectionId) {
                          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="text-sm text-[#6b6b6b] hover:text-[#d4af37] transition-colors flex items-center gap-2 group"
                    >
                      <span>{link}</span>
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display text-sm uppercase tracking-wider text-[#1a1a1a] mb-6">
                {footerConfig.contactTitle}
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#d4af37] mt-0.5" />
                  <div>
                    <p className="text-sm text-[#6b6b6b]">{footerConfig.emailLabel}</p>
                    <a href={`mailto:${footerConfig.email}`} className="text-sm text-[#1a1a1a] hover:text-[#d4af37] transition-colors">
                      {footerConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#d4af37] mt-0.5" />
                  <div>
                    <p className="text-sm text-[#6b6b6b]">{footerConfig.phoneLabel}</p>
                    <a href={`tel:${footerConfig.phone}`} className="text-sm text-[#1a1a1a] hover:text-[#d4af37] transition-colors">
                      {footerConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#d4af37] mt-0.5" />
                  <div>
                    <p className="text-sm text-[#6b6b6b]">{footerConfig.addressLabel}</p>
                    <span className="text-sm text-[#1a1a1a]">{footerConfig.address}</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-display text-sm uppercase tracking-wider text-[#1a1a1a] mb-6">
                {footerConfig.newsletterTitle}
              </h4>
              <p className="text-sm text-[#6b6b6b] mb-4">
                {footerConfig.newsletterDescription}
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="La tua email"
                  className="flex-grow px-4 py-3 bg-white border border-[#e8d5d5] rounded-lg text-sm text-[#1a1a1a] placeholder:text-[#6b6b6b]/50 focus:outline-none focus:border-[#d4af37]"
                />
                <button
                  onClick={handleContactClick}
                  className="px-4 py-3 bg-[#d4af37] text-white rounded-lg text-sm font-medium hover:bg-[#c4a030] transition-colors"
                >
                  {footerConfig.newsletterButtonText}
                </button>
              </div>
            </div>
          </div>

          {/* Footer image grid */}
          {footerConfig.galleryImages.length > 0 && (
            <div className="mb-12">
              <p className="font-mono-custom text-xs text-[#6b6b6b] uppercase tracking-wider mb-4">
                Gallery
              </p>
              <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                {footerConfig.galleryImages.map((image, index) => (
                  <div
                    key={image.id}
                    className="relative aspect-square overflow-hidden rounded-lg footer-grid-item cursor-pointer"
                    onMouseEnter={() => setHoveredImage(index)}
                    onMouseLeave={() => setHoveredImage(null)}
                  >
                    <img
                      src={image.src}
                      alt=""
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        hoveredImage === index ? 'scale-110 brightness-110' : 'brightness-90'
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom bar */}
          <div className="pt-8 border-t border-[#e8d5d5] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#6b6b6b] font-mono-custom">
              {footerConfig.copyrightText}
            </p>
            <div className="flex gap-6">
              {footerConfig.bottomLinks.map((link) => (
                <a key={link} href="#" className="text-xs text-[#6b6b6b] hover:text-[#d4af37] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
