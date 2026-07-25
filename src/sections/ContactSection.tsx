// ============================================
// CONTACT SECTION - mappa placeholder + orari + contatti
// ============================================

import { MapPin, Phone, MessageCircle, Instagram, Mail } from 'lucide-react';
import { contactContent } from '@/config';
import { useAppState } from '@/state/AppStateContext';
import SectionHeading from '@/components/SectionHeading';
import useReveal from '@/hooks/useReveal';

const DAY_ROWS: { key: string; label: string; jsDay: number }[] = [
  { key: 'monday', label: 'Lunedì', jsDay: 1 },
  { key: 'tuesday', label: 'Martedì', jsDay: 2 },
  { key: 'wednesday', label: 'Mercoledì', jsDay: 3 },
  { key: 'thursday', label: 'Giovedì', jsDay: 4 },
  { key: 'friday', label: 'Venerdì', jsDay: 5 },
  { key: 'saturday', label: 'Sabato', jsDay: 6 },
  { key: 'sunday', label: 'Domenica', jsDay: 0 },
];

const ContactSection = () => {
  const { state } = useAppState();
  const { salon } = state;
  const sectionRef = useReveal<HTMLElement>();
  const todayJs = new Date().getDay();

  return (
    <section id="contatti" ref={sectionRef} className="bg-cream py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="CONTATTI"
          title={
            <>
              Vieni a <em className="italic text-gold">trovarci</em>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Mappa placeholder + orari */}
          <div className="space-y-6" data-reveal-item>
            {/* TODO (Fase 2): embed mappa leggera (OpenStreetMap) */}
            <div className="flex aspect-[16/9] flex-col items-center justify-center gap-3 rounded-2xl border border-charcoal/10 bg-creamDeep">
              <MapPin className="h-10 w-10 text-gold" />
              <p className="max-w-xs text-center text-sm font-medium text-charcoal">
                {salon.location}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-warmGray">
                Mappa in arrivo
              </p>
            </div>

            {/* Tabella orari */}
            <div className="card-elegant p-6 md:p-8">
              <h3 className="font-display text-2xl text-charcoal">Orari di apertura</h3>
              <div className="mt-4 divide-y divide-charcoal/5">
                {DAY_ROWS.map(day => {
                  const hours = salon.hours[day.key];
                  const closed = !hours || hours === 'CLOSED';
                  const isToday = day.jsDay === todayJs;
                  return (
                    <div
                      key={day.key}
                      className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
                        isToday ? 'bg-goldTint' : ''
                      }`}
                    >
                      <span className={`font-medium ${isToday ? 'text-goldDeep' : 'text-charcoal'}`}>
                        {day.label}
                        {isToday && (
                          <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.2em] text-goldDeep">
                            oggi
                          </span>
                        )}
                      </span>
                      <span className={`font-mono text-xs ${closed ? 'text-warmGray' : 'text-charcoal'}`}>
                        {closed ? 'Chiuso' : hours}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card contatti */}
          <div className="space-y-4" data-reveal-item>
            <a
              href={`tel:${contactContent.phoneHref}`}
              className="card-elegant flex items-center gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-goldTint text-goldDeep">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-warmGray">
                  Telefono
                </p>
                <p className="font-display text-xl text-charcoal">{contactContent.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={contactContent.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="card-elegant flex items-center gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-goldTint text-goldDeep">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-warmGray">
                  WhatsApp
                </p>
                <p className="font-display text-xl text-charcoal">Scrivici un messaggio</p>
              </div>
            </a>

            <a
              href={contactContent.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="card-elegant flex items-center gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-goldTint text-goldDeep">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-warmGray">
                  Instagram
                </p>
                <p className="font-display text-xl text-charcoal">Segui il salone</p>
              </div>
            </a>

            <a
              href={`mailto:${contactContent.email}`}
              className="card-elegant flex items-center gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-goldTint text-goldDeep">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-warmGray">
                  Email
                </p>
                <p className="break-all font-display text-lg text-charcoal">{contactContent.email}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
