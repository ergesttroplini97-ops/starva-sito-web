// ============================================
// FOOTER - fondo grafite, link di navigazione e prenotazione
// Niente newsletter finta, niente mini-gallery (ridondante con Il Salone).
// ============================================

import { Link } from 'react-router';
import { Instagram, Facebook } from 'lucide-react';
import { landingNavItems } from '@/config';
import { useAppState } from '@/state/AppStateContext';
import useReveal from '@/hooks/useReveal';

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const Footer = () => {
  const { state } = useAppState();
  const { salon } = state;
  const sectionRef = useReveal<HTMLElement>(0.05);

  return (
    <footer ref={sectionRef} className="bg-charcoal text-cream/80">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div data-reveal-item>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-lg text-white">
                B
              </div>
              <div className="leading-tight">
                <p className="font-display text-lg text-cream">New Beauty Center</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold">
                  Barby · Busto Arsizio
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              Il tuo atelier di bellezza di quartiere: estetica, capelli e barber, con la cura di
              una bottega italiana.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition-colors hover:border-gold hover:text-gold"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Naviga */}
          <div data-reveal-item>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">Naviga</h3>
            <ul className="mt-4 space-y-2.5">
              {landingNavItems.map(item => (
                <li key={item.sectionId}>
                  <button
                    onClick={() => scrollToSection(item.sectionId)}
                    className="text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Prenota */}
          <div data-reveal-item>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">Prenota</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/prenota" className="text-sm text-cream/60 transition-colors hover:text-gold">
                  Prenota un appuntamento
                </Link>
              </li>
              <li>
                <Link to="/promozioni" className="text-sm text-cream/60 transition-colors hover:text-gold">
                  Promozioni e pacchetti
                </Link>
              </li>
              <li>
                <Link to="/area-cliente" className="text-sm text-cream/60 transition-colors hover:text-gold">
                  Area cliente
                </Link>
              </li>
            </ul>
          </div>

          {/* Orari + Legale */}
          <div data-reveal-item>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">Orari</h3>
            <p className="mt-4 font-mono text-xs leading-relaxed text-cream/60">
              MAR–VEN 9:00–19:30
              <br />
              SAB 9:00–18:00
              <br />
              LUN–DOM chiuso
            </p>
            <p className="mt-4 text-sm text-cream/60">{salon.location}</p>
            <h3 className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-gold">
              Legale
            </h3>
            <ul className="mt-4 space-y-2.5">
              {/* TODO: pagine privacy/termini reali */}
              <li>
                <span className="text-sm text-cream/40">Privacy Policy (in arrivo)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 md:flex-row">
          <p className="font-mono text-[11px] text-cream/40">
            © {new Date().getFullYear()} New Beauty Center Barby. Tutti i diritti riservati.
          </p>
          <p className="font-mono text-[11px] text-cream/40">
            Prenotazioni online by New Beauty Center
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
