// ============================================
// SITE HEADER - Navigazione landing (sticky)
// Marchio a sinistra, ancore al centro, CTA "Prenota ora" a destra.
// Su mobile: hamburger -> Sheet laterale. Si compatta su scroll (CSS).
// ============================================

import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Menu } from 'lucide-react';
import { landingNavItems } from '@/config';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export const BrandMark = ({ compact = false }: { compact?: boolean }) => (
  <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
    <div
      className={`flex items-center justify-center rounded-full bg-gold font-display text-white ${
        compact ? 'h-9 w-9 text-base' : 'h-10 w-10 text-lg'
      }`}
      aria-hidden="true"
    >
      B
    </div>
    <div className="leading-tight">
      <p className="font-display text-base text-charcoal">New Beauty Center</p>
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-goldDeep">
        Barby · Busto Arsizio
      </p>
    </div>
  </Link>
);

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-charcoal/5 bg-cream/80 backdrop-blur transition-all duration-300 ${
        scrolled ? 'shadow-card' : ''
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 md:px-8 ${
          scrolled ? 'h-14' : 'h-[72px]'
        }`}
      >
        <BrandMark compact={scrolled} />

        {/* Nav centrale */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Sezioni">
          {landingNavItems.map(item => (
            <button
              key={item.sectionId}
              onClick={() => scrollToSection(item.sectionId)}
              className="rounded-full px-4 py-2 text-sm font-medium text-warmGray transition-colors hover:bg-creamDeep hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <Link to="/prenota" className="btn-primary hidden !px-6 !py-2.5 sm:inline-flex">
            Prenota ora
          </Link>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-creamDeep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:hidden"
                aria-label="Apri menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-cream">
              <SheetHeader>
                <SheetTitle className="font-display text-charcoal">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Sezioni mobile">
                {landingNavItems.map(item => (
                  <button
                    key={item.sectionId}
                    onClick={() => {
                      setOpen(false);
                      scrollToSection(item.sectionId);
                    }}
                    className="rounded-xl px-4 py-3 text-left text-base font-medium text-charcoal transition-colors hover:bg-creamDeep"
                  >
                    {item.label}
                  </button>
                ))}
                <Link
                  to="/prenota"
                  onClick={() => setOpen(false)}
                  className="btn-primary mt-4"
                >
                  Prenota ora
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
