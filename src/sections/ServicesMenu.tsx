// ============================================
// SERVICES MENU - Listino servizi
// Chips categoria + righe ServiceRow, click -> /prenota?servizio=<id>
// ============================================

import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Sparkles } from 'lucide-react';
import { useAppState } from '@/state/AppStateContext';
import { CATEGORY_LABELS } from '@/lib/data';
import SectionHeading from '@/components/SectionHeading';
import ServiceRow from '@/components/ServiceRow';
import useReveal from '@/hooks/useReveal';

const CATEGORY_ORDER = ['capelli', 'barba', 'viso', 'unghie', 'corpo', 'depilazione'];

const ServicesMenu = () => {
  const { state } = useAppState();
  const { services, packages } = state.salon;
  const navigate = useNavigate();
  const sectionRef = useReveal<HTMLElement>();

  const categories = useMemo(
    () => CATEGORY_ORDER.filter(cat => services.some(s => s.category === cat)),
    [services]
  );
  const [activeCategory, setActiveCategory] = useState<string>(categories[0] ?? 'capelli');

  const visibleServices = useMemo(
    () => services.filter(s => s.category === activeCategory),
    [services, activeCategory]
  );

  const serviceMap = useMemo(() => new Map(services.map(s => [s.id, s])), [services]);

  return (
    <section id="servizi" ref={sectionRef} className="bg-blush py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="IL LISTINO"
          title={
            <>
              Trattamenti e <em className="italic text-gold">servizi</em>
            </>
          }
          note="Paga in sede · prenota in 1 minuto"
        />

        {/* Chips categoria */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Categorie di servizi"
          data-reveal-item
        >
          {categories.map(cat => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                activeCategory === cat
                  ? 'border-charcoal bg-charcoal text-cream'
                  : 'border-charcoal/15 text-warmGray hover:border-gold'
              }`}
            >
              {CATEGORY_LABELS[cat] || cat}
            </button>
          ))}
        </div>

        {/* Lista servizi */}
        <div className="mx-auto mt-8 max-w-3xl" data-reveal-item>
          {visibleServices.map(service => (
            <ServiceRow
              key={service.id}
              service={service}
              onClick={() => navigate(`/prenota?servizio=${service.id}`)}
            />
          ))}
        </div>

        {/* Pacchetti */}
        {packages.length > 0 && (
          <div className="mx-auto mt-12 max-w-3xl" data-reveal-item>
            <div className="rounded-2xl border border-gold/30 bg-white p-6 shadow-card md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-goldTint text-goldDeep">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-2xl text-charcoal">Pacchetti convenienti</h3>
                  <div className="mt-3 space-y-2">
                    {packages.map(pkg => {
                      const names = pkg.services
                        .map(id => serviceMap.get(id)?.name)
                        .filter(Boolean)
                        .join(' + ');
                      return (
                        <p key={pkg.id} className="text-sm text-warmGray">
                          <span className="font-medium text-charcoal">{pkg.name}</span>
                          {names && <span> — {names}</span>}
                          <span className="ml-2 font-display text-base text-charcoal">
                            € {pkg.total_price}
                          </span>
                          <span className="ml-2 rounded-full bg-goldTint px-2 py-0.5 text-[11px] font-medium text-goldDeep">
                            Risparmi €{pkg.discount}
                          </span>
                        </p>
                      );
                    })}
                  </div>
                  <Link
                    to="/promozioni"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-goldDeep hover:underline"
                  >
                    Vedi tutte le promozioni
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesMenu;
