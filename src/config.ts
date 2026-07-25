// =============================================================================
// Site Configuration — New Beauty Center Barby (SPA unificata)
// Contenuti della landing. Dati operativi (servizi, operatori, orari, pacchetti)
// vivono nel seed: src/lib/data.ts
// =============================================================================

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: 'New Beauty Center Barby — Estetica, Capelli e Barber a Busto Arsizio',
  description:
    'New Beauty Center Barby a Busto Arsizio: estetica, capelli e barber. Prenota online in un minuto, paghi in sede.',
  language: 'it',
};

// -- Navigazione landing -------------------------------------------------------
export interface LandingNavItem {
  label: string;
  sectionId: string;
}

export const landingNavItems: LandingNavItem[] = [
  { label: 'Servizi', sectionId: 'servizi' },
  { label: 'Il Team', sectionId: 'team' },
  { label: 'Il Salone', sectionId: 'salone' },
  { label: 'Recensioni', sectionId: 'recensioni' },
  { label: 'Contatti', sectionId: 'contatti' },
];

// -- Hero ----------------------------------------------------------------------
export const heroContent = {
  eyebrow: 'ESTETICA · CAPELLI · BARBER — BUSTO ARSIZIO',
  titleLead: 'Il tuo momento di',
  titleAccent: 'bellezza',
  titleTail: ', nel cuore di Busto Arsizio.',
  subtitle:
    'Un atelier di quartiere dove estetica, capelli e barber si incontrano. Prenota online in un minuto, paghi comodamente in sede.',
  ctaPrimary: 'Prenota ora',
  ctaSecondary: 'Scopri i servizi',
  quickHours: 'MAR–VEN 9:00–19:30 · SAB 9:00–18:00',
};

// -- Contatti ------------------------------------------------------------------
export const contactContent = {
  phoneDisplay: '+39 0331 000 000', // TODO: numero reale del salone
  phoneHref: '+390331000000',
  whatsappHref: 'https://wa.me/390331000000', // TODO: numero WhatsApp reale
  instagramHref: 'https://instagram.com',
  email: 'info@newbeautycenterbarby.it', // TODO: email reale
};

// -- Recensioni ----------------------------------------------------------------
// Rating aggregato reale (Treatwell). Le citazioni brevi sotto sono estratte
// dal feedback clienti del seed; sostituire con recensioni Treatwell reali.
export interface LandingReview {
  id: number;
  name: string;
  service: string;
  text: string;
}

export const landingReviews: LandingReview[] = [
  {
    id: 1,
    name: 'Marco R.',
    service: 'Taglio uomo',
    text: 'Mattia il top! Ambiente curato e risultato sempre preciso.',
  },
  {
    id: 2,
    name: 'Elena B.',
    service: 'Colore + piega',
    text: 'Colore fantastico fatto da Alessandra, esattamente come lo volevo.',
  },
  {
    id: 3,
    name: 'Valeria M.',
    service: 'Manicure semipermanente',
    text: 'Molto precisa, il semipermanente dura settimane. Consigliatissima.',
  },
  {
    id: 4,
    name: 'Giuseppe V.',
    service: 'Barba',
    text: 'Modellatura barba con panno caldo: un rituale che vale la visita.',
  },
];

export const treatwellUrl = 'https://www.treatwell.it';
