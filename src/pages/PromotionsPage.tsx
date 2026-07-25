// ============================================
// PROMOTIONS PAGE - /promozioni
// Pacchetti con CTA -> /prenota?servizio=<id> / ?pacchetto=<id>
// ============================================

import React from 'react';
import { Link } from 'react-router';
import { Check, TicketPercent } from 'lucide-react';
import { useAppState } from '@/state/AppStateContext';
import PageHeader from '@/components/PageHeader';

// Promozioni a tempo (oltre ai pacchetti fissi del seed)
const PROMOTIONS = [
  {
    id: 'promo_estate',
    title: 'Pacchetto Estate',
    description: 'Taglio + Colore + Piega + Trattamento viso idratante',
    services: ['taglio_donna', 'colore_piega_corta', 'trattamenti_viso'],
    originalPrice: 138,
    promoPrice: 99,
    validUntil: '31 Agosto 2026'
  },
  {
    id: 'promo_uomo',
    title: 'Pacchetto Gentleman',
    description: 'Taglio uomo + Regolazione barba',
    services: ['taglio_uomo', 'taglio_barba'],
    originalPrice: 28,
    promoPrice: 22,
    validUntil: '31 Luglio 2026'
  },
  {
    id: 'promo_relax',
    title: 'Pacchetto Benessere',
    description: 'Massaggio rilassante 60min + Pulizia viso profonda + Manicure',
    services: ['massaggio', 'trattamenti_viso', 'manicure'],
    originalPrice: 120,
    promoPrice: 89,
    validUntil: '15 Settembre 2026'
  }
];

const PromotionsPage: React.FC = () => {
  const { state } = useAppState();
  const { salon } = state;
  const serviceMap = new Map(salon.services.map(s => [s.id, s]));

  return (
    <div className="mx-auto max-w-5xl px-5 pt-10 md:px-8">
      <PageHeader
        eyebrow="OFFERTE"
        title="Promozioni e pacchetti"
        subtitle="Pacchetti esclusivi per i nostri clienti. Prenoti online, paghi in sede."
      />

      {PROMOTIONS.length === 0 && salon.packages.length === 0 ? (
        <div className="card-elegant p-12 text-center">
          <p className="font-display text-2xl text-charcoal">Nessuna promozione attiva</p>
          <p className="mt-2 text-sm text-warmGray">Torna a trovarci presto: le offerte cambiano spesso.</p>
        </div>
      ) : (
        <>
          {/* Promo a tempo */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROMOTIONS.map(promo => {
              const saving = promo.originalPrice - promo.promoPrice;
              return (
                <article
                  key={promo.id}
                  className="flex flex-col rounded-2xl border border-gold/20 bg-blush p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="w-fit rounded-full bg-goldTint px-3 py-1 text-xs font-semibold text-goldDeep">
                    Risparmi €{saving}
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-charcoal">{promo.title}</h3>
                  <p className="mt-1 text-sm text-warmGray">{promo.description}</p>

                  <ul className="mt-4 space-y-1.5">
                    {promo.services.map(sid => {
                      const svc = serviceMap.get(sid);
                      return svc ? (
                        <li key={sid} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 flex-shrink-0 text-gold" />
                          <span className="text-charcoal">{svc.name}</span>
                          <span className="ml-auto font-mono text-xs text-warmGray">{svc.duration}&prime;</span>
                        </li>
                      ) : null;
                    })}
                  </ul>

                  <div className="mt-6 flex items-end gap-2">
                    <span className="text-sm text-warmGray line-through">€ {promo.originalPrice}</span>
                    <span className="font-display text-3xl text-charcoal">€ {promo.promoPrice}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-warmGray">Valido fino al {promo.validUntil}</p>

                  <Link
                    to={`/prenota?servizio=${promo.services[0]}`}
                    className="btn-primary mt-5 w-full"
                  >
                    Prenota questo pacchetto
                  </Link>
                </article>
              );
            })}
          </div>

          {/* Pacchetti fissi dal seed */}
          {salon.packages.length > 0 && (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {salon.packages.map(pkg => {
                const services = pkg.services.map(sid => serviceMap.get(sid)).filter(Boolean);
                const full = services.reduce((sum, s) => sum + (s?.price ?? 0), 0);
                return (
                  <article
                    key={pkg.id}
                    className="flex flex-col rounded-2xl border border-gold/20 bg-blush p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-goldTint text-goldDeep">
                        <TicketPercent className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-goldTint px-3 py-1 text-xs font-semibold text-goldDeep">
                        Risparmi €{pkg.discount}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl text-charcoal">{pkg.name}</h3>
                    <ul className="mt-3 space-y-1.5">
                      {services.map(s => s && (
                        <li key={s.id} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 flex-shrink-0 text-gold" />
                          <span className="text-charcoal">{s.name}</span>
                          <span className="ml-auto font-mono text-xs text-warmGray">{s.duration}&prime;</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-end gap-2">
                      <span className="text-sm text-warmGray line-through">€ {full}</span>
                      <span className="font-display text-3xl text-charcoal">€ {pkg.total_price}</span>
                    </div>
                    <Link
                      to={`/prenota?pacchetto=${pkg.id}`}
                      className="btn-primary mt-5 w-full"
                    >
                      Prenota questo pacchetto
                    </Link>
                  </article>
                );
              })}
            </div>
          )}

          {/* Fedeltà */}
          <div className="mt-10 rounded-2xl bg-charcoal p-8 text-center text-cream">
            <h3 className="font-display text-2xl">Programma fedeltà</h3>
            <p className="mt-1 text-sm text-cream/60">
              Ogni €10 spesi = 1 punto. Accumula punti per sconti esclusivi!
            </p>
            <div className="mt-5 flex items-center justify-center gap-6">
              <div className="text-center">
                <p className="font-display text-2xl text-gold">10 pts</p>
                <p className="text-[11px] text-cream/50">= €5 sconto</p>
              </div>
              <div className="h-8 w-px bg-cream/20" />
              <div className="text-center">
                <p className="font-display text-2xl text-gold">25 pts</p>
                <p className="text-[11px] text-cream/50">= €15 sconto</p>
              </div>
              <div className="h-8 w-px bg-cream/20" />
              <div className="text-center">
                <p className="font-display text-2xl text-gold">50 pts</p>
                <p className="text-[11px] text-cream/50">= €35 sconto</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PromotionsPage;
