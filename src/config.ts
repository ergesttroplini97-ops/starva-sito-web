// =============================================================================
// Site Configuration - New Beauty Center Barby
// Edit ONLY this file to customize all content across the site.
// All animations, layouts, and styles are controlled by the components.
// =============================================================================

// -- Site-wide settings -------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "New Beauty Center Barby - Salone di Bellezza Peschiera Borromeo",
  description: "New Beauty Center Barby a Peschiera Borromeo (MI). Taglio, colore, piega, estetica e unghie. Prenota ora il tuo appuntamento di bellezza.",
  language: "it",
};

// -- Hero Section -------------------------------------------------------------
export interface HeroNavItem {
  label: string;
  sectionId: string;
  icon: "disc" | "play" | "calendar" | "music";
}

export interface HeroConfig {
  backgroundImage: string;
  brandName: string;
  decodeText: string;
  decodeChars: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryTarget: string;
  ctaSecondary: string;
  ctaSecondaryTarget: string;
  cornerLabel: string;
  cornerDetail: string;
  navItems: HeroNavItem[];
}

export const heroConfig: HeroConfig = {
  backgroundImage: "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg",
  brandName: "New Beauty Center Barby",
  decodeText: "BEAUTY CENTER",
  decodeChars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  subtitle: "Il tuo rifugio di bellezza a Peschiera Borromeo",
  ctaPrimary: "Prenota Ora",
  ctaPrimaryTarget: "contact",
  ctaSecondary: "Scopri i Servizi",
  ctaSecondaryTarget: "services",
  cornerLabel: "Rating 4.9/5",
  cornerDetail: "500+ Recensioni",
  navItems: [
    { label: "Chi Siamo", sectionId: "about", icon: "disc" },
    { label: "Servizi", sectionId: "services", icon: "play" },
    { label: "Recensioni", sectionId: "reviews", icon: "calendar" },
    { label: "Contatti", sectionId: "contact", icon: "music" },
  ],
};

// -- Album Cube Section (Trasformato in Chi Siamo) ---------------------------
export interface Album {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface AlbumCubeConfig {
  albums: Album[];
  cubeTextures: string[];
  scrollHint: string;
}

export const albumCubeConfig: AlbumCubeConfig = {
  albums: [
    {
      id: 1,
      title: "CHI SIAMO",
      subtitle: "ESPERIENZA",
      image: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg",
    },
    {
      id: 2,
      title: "PROFESSIONALITÀ",
      subtitle: "PASSIONE",
      image: "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg",
    },
    {
      id: 3,
      title: "QUALITÀ",
      subtitle: "ECCELLENZA",
      image: "/Screenshot_14-4-2026_235658_www.treatwell.it.jpeg",
    },
    {
      id: 4,
      title: "BENESSERE",
      subtitle: "RELAX",
      image: "/salone-estetica.png",
    },
  ],
  cubeTextures: [
    "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg",
    "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg",
    "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg",
    "/Screenshot_14-4-2026_235658_www.treatwell.it.jpeg",
    "/salone-estetica.png",
    "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg",
  ],
  scrollHint: "Scorri per esplorare",
};

// -- Parallax Gallery Section (Galleria Salone) -------------------------------
export interface ParallaxImage {
  id: number;
  src: string;
  alt: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  date: string;
}

export interface ParallaxGalleryConfig {
  sectionLabel: string;
  sectionTitle: string;
  galleryLabel: string;
  galleryTitle: string;
  marqueeTexts: string[];
  endCtaText: string;
  parallaxImagesTop: ParallaxImage[];
  parallaxImagesBottom: ParallaxImage[];
  galleryImages: GalleryImage[];
}

export const parallaxGalleryConfig: ParallaxGalleryConfig = {
  sectionLabel: "IL NOSTRO SALONE",
  sectionTitle: "Un ambiente accogliente e professionale",
  galleryLabel: "GALLERIA",
  galleryTitle: "Scopri i nostri spazi",
  marqueeTexts: [
    "TAGLIO • COLORE • PIEGA • SHATUSH • BALAYAGE • MANICURE • SEMIPERMANENTE • ESTETICA • BENESSERE • ",
    "TAGLIO • COLORE • PIEGA • SHATUSH • BALAYAGE • MANICURE • SEMIPERMANENTE • ESTETICA • BENESSERE • ",
  ],
  endCtaText: "Prenota la tua esperienza di bellezza",
  parallaxImagesTop: [
    { id: 1, src: "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg", alt: "Ingresso salone" },
    { id: 2, src: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg", alt: "Postazioni lavoro" },
    { id: 3, src: "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg", alt: "Cabina estetica" },
    { id: 4, src: "/Screenshot_14-4-2026_235658_www.treatwell.it.jpeg", alt: "Zona manicure" },
    { id: 5, src: "/salone-estetica.png", alt: "Dettagli salone" },
    { id: 6, src: "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg", alt: "Atmosfera salone" },
  ],
  parallaxImagesBottom: [
    { id: 1, src: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg", alt: "Postazioni taglio" },
    { id: 2, src: "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg", alt: "Cabina trattamenti" },
    { id: 3, src: "/Screenshot_14-4-2026_235658_www.treatwell.it.jpeg", alt: "Zona unghie" },
    { id: 4, src: "/salone-estetica.png", alt: "Dettagli interni" },
    { id: 5, src: "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg", alt: "Ingresso" },
    { id: 6, src: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg", alt: "Atmosfera" },
  ],
  galleryImages: [
    { id: 1, src: "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg", title: "Ingresso", date: "Salone" },
    { id: 2, src: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg", title: "Postazioni", date: "Parrucchiere" },
    { id: 3, src: "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg", title: "Cabina", date: "Estetica" },
    { id: 4, src: "/Screenshot_14-4-2026_235658_www.treatwell.it.jpeg", title: "Manicure", date: "Unghie" },
    { id: 5, src: "/salone-estetica.png", title: "Dettagli", date: "Interni" },
    { id: 6, src: "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg", title: "Atmosfera", date: "Relax" },
  ],
};

// -- Tour Schedule Section (Trasformato in Servizi & Prezzi) ------------------
export interface TourDate {
  id: number;
  date: string;
  time: string;
  city: string;
  venue: string;
  status: "on-sale" | "sold-out" | "coming-soon";
  image: string;
}

export interface TourStatusLabels {
  onSale: string;
  soldOut: string;
  comingSoon: string;
  default: string;
}

export interface TourScheduleConfig {
  sectionLabel: string;
  sectionTitle: string;
  vinylImage: string;
  buyButtonText: string;
  detailsButtonText: string;
  bottomNote: string;
  bottomCtaText: string;
  statusLabels: TourStatusLabels;
  tourDates: TourDate[];
}

export const tourScheduleConfig: TourScheduleConfig = {
  sectionLabel: "LISTINO PREZZI",
  sectionTitle: "I nostri servizi",
  vinylImage: "/salone-estetica.png",
  buyButtonText: "Prenota",
  detailsButtonText: "Dettagli",
  bottomNote: "Tutti i prezzi sono indicativi e possono variare in base alla lunghezza e alla complessità dei capelli",
  bottomCtaText: "Prenota il tuo appuntamento",
  statusLabels: {
    onSale: "Disponibile",
    soldOut: "Prenotato",
    comingSoon: "Prossimamente",
    default: "Info",
  },
  tourDates: [
    {
      id: 1,
      date: "2026.01.01",
      time: "09:45",
      city: "Piega Corta",
      venue: "€15",
      status: "on-sale",
      image: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg",
    },
    {
      id: 2,
      date: "2026.01.01",
      time: "09:45",
      city: "Piega Media",
      venue: "€20",
      status: "on-sale",
      image: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg",
    },
    {
      id: 3,
      date: "2026.01.01",
      time: "09:45",
      city: "Taglio Donna",
      venue: "€17",
      status: "on-sale",
      image: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg",
    },
    {
      id: 4,
      date: "2026.01.01",
      time: "09:45",
      city: "Colore",
      venue: "€32",
      status: "on-sale",
      image: "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg",
    },
    {
      id: 5,
      date: "2026.01.01",
      time: "09:45",
      city: "Shatush / Balayage",
      venue: "da €60",
      status: "on-sale",
      image: "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg",
    },
    {
      id: 6,
      date: "2026.01.01",
      time: "09:45",
      city: "Manicure",
      venue: "€15",
      status: "on-sale",
      image: "/Screenshot_14-4-2026_235658_www.treatwell.it.jpeg",
    },
    {
      id: 7,
      date: "2026.01.01",
      time: "09:45",
      city: "Semipermanente",
      venue: "€25",
      status: "on-sale",
      image: "/Screenshot_14-4-2026_235658_www.treatwell.it.jpeg",
    },
  ],
};

// -- Footer Section -----------------------------------------------------------
export interface FooterImage {
  id: number;
  src: string;
}

export interface SocialLink {
  icon: "instagram" | "facebook" | "twitter" | "youtube" | "music";
  label: string;
  href: string;
}

export interface FooterConfig {
  portraitImage: string;
  portraitAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  artistLabel: string;
  artistName: string;
  artistSubtitle: string;
  brandName: string;
  brandDescription: string;
  quickLinksTitle: string;
  quickLinks: string[];
  contactTitle: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  addressLabel: string;
  address: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  subscribeAlertMessage: string;
  copyrightText: string;
  bottomLinks: string[];
  socialLinks: SocialLink[];
  galleryImages: FooterImage[];
}

export const footerConfig: FooterConfig = {
  portraitImage: "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg",
  portraitAlt: "New Beauty Center Barby",
  heroTitle: "BEAUTY",
  heroSubtitle: "IL TUO RIFUGIO DI BELLEZZA",
  artistLabel: "Salone",
  artistName: "New Beauty Center",
  artistSubtitle: "Barby - Peschiera Borromeo",
  brandName: "New Beauty Center Barby",
  brandDescription: "Il tuo salone di bellezza di fiducia a Peschiera Borromeo. Offriamo servizi professionali di parrucchiere, estetica e cura delle unghie in un ambiente accogliente e rilassante.",
  quickLinksTitle: "Link Rapidi",
  quickLinks: ["Chi Siamo", "Servizi", "Listino Prezzi", "Recensioni", "Contatti"],
  contactTitle: "Contatti",
  emailLabel: "Email",
  email: "info@newbeautycenterbarby.it",
  phoneLabel: "Telefono",
  phone: "+39 02 1234 5678",
  addressLabel: "Indirizzo",
  address: "Via Giuseppe Di Vittorio 15, 20068 Peschiera Borromeo (MI)",
  newsletterTitle: "Resta Aggiornata",
  newsletterDescription: "Iscriviti per ricevere offerte esclusive e novità dal nostro salone.",
  newsletterButtonText: "Iscriviti",
  subscribeAlertMessage: "Grazie per l'iscrizione! Ti terremo aggiornata sulle nostre novità.",
  copyrightText: "© 2026 New Beauty Center Barby. Tutti i diritti riservati.",
  bottomLinks: ["Privacy Policy", "Termini di Servizio", "Cookie Policy"],
  socialLinks: [
    { icon: "instagram", label: "Instagram", href: "https://instagram.com" },
    { icon: "facebook", label: "Facebook", href: "https://facebook.com" },
  ] as any,
  galleryImages: [
    { id: 1, src: "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg" },
    { id: 2, src: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg" },
    { id: 3, src: "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg" },
    { id: 4, src: "/Screenshot_14-4-2026_235658_www.treatwell.it.jpeg" },
    { id: 5, src: "/salone-estetica.png" },
    { id: 6, src: "/Screenshot_14-4-2026_23550_www.treatwell.it.jpeg" },
    { id: 7, src: "/Screenshot_14-4-2026_235618_www.treatwell.it.jpeg" },
    { id: 8, src: "/Screenshot_14-4-2026_235631_www.treatwell.it.jpeg" },
  ],
};
