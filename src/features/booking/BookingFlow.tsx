// ============================================
// BOOKING FLOW - Flusso prenotazione cliente
// ============================================
// Pagamenti: NESSUN dato carta viene raccolto. Lo step finale e' una
// conferma "paga in sede".
// TODO (Fase 2): integrare Stripe PaymentIntent tramite Supabase Edge
// Function per acconti/caparre online, senza mai toccare dati carta qui.
// ============================================

import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Info, Star, Wallet } from 'lucide-react';
import { useAppState } from '@/state/AppStateContext';
import type { Booking, Client } from '@/types';
import { CATEGORY_LABELS } from '@/lib/data';
import { getAvailableTimeSlots, calculateEndTime, formatDateItalian } from '@/lib/booking';
import { Avatar } from '@/components/Avatar';
import BookingStepper from '@/features/booking/BookingStepper';

type Step = 1 | 2 | 3 | 4 | 5 | 6;

const CATEGORIES = ['capelli', 'barba', 'viso', 'unghie', 'corpo', 'depilazione'];

const STEPS: { n: Step; label: string }[] = [
  { n: 1, label: 'Servizio' },
  { n: 2, label: 'Operatore' },
  { n: 3, label: 'Data' },
  { n: 4, label: 'Dati' },
  { n: 5, label: 'Riepilogo' },
  { n: 6, label: 'Conferma' }
];

const STEP_TITLES: Record<Step, string> = {
  1: 'Seleziona il servizio',
  2: "Scegli l'operatore",
  3: 'Seleziona data e ora',
  4: 'I tuoi dati',
  5: 'Riepilogo e conferma',
  6: 'Prenotazione confermata'
};

const inputClass =
  'w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-warmGray/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold';

export const BookingFlow: React.FC = () => {
  const { state, addBooking, addClient } = useAppState();
  const { salon, clients, bookings, operatorSchedules } = state;
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState<Step>(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('capelli');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [selectedOperatorId, setSelectedOperatorId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  // Client personal info
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');

  const headingRef = useRef<HTMLHeadingElement>(null);

  // Deep-link: /prenota?servizio=<id> preseleziona categoria+servizio;
  // /prenota?pacchetto=<id> preseleziona il primo servizio del pacchetto.
  useEffect(() => {
    const serviceParam = searchParams.get('servizio');
    const packageParam = searchParams.get('pacchetto');

    let serviceId = serviceParam;
    if (!serviceId && packageParam) {
      const pkg = salon.packages.find(p => p.id === packageParam);
      serviceId = pkg?.services[0] ?? null;
    }

    if (serviceId) {
      const service = salon.services.find(s => s.id === serviceId);
      if (service) {
        setSelectedCategory(service.category);
        setSelectedServiceId(service.id);
        setStep(2);
      }
    }
    // Solo al primo render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Focus management: a ogni cambio step il focus va sul titolo dello step
  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const selectedService = salon.services.find(s => s.id === selectedServiceId);

  const filteredServices = useMemo(
    () => salon.services.filter(s => s.category === selectedCategory),
    [salon.services, selectedCategory]
  );

  const filteredOperators = useMemo(() => {
    if (!selectedService) return [];
    return salon.operators.filter(o =>
      o.specialties.includes(selectedService.category) ||
      (selectedService.id === 'taglio_uomo' && o.specialties.includes('taglio_uomo')) ||
      (selectedService.id === 'taglio_donna' && o.specialties.includes('capelli'))
    );
  }, [salon.operators, selectedService]);

  // "Nessuna preferenza": assegna il primo operatore disponibile per il servizio
  const effectiveOperatorId =
    selectedOperatorId === 'any' ? filteredOperators[0]?.id ?? '' : selectedOperatorId;

  const selectedOperator = salon.operators.find(o => o.id === effectiveOperatorId);

  const availableSlots = useMemo(() => {
    if (!selectedDate || !effectiveOperatorId || !selectedService) return [];
    return getAvailableTimeSlots(selectedDate, effectiveOperatorId, selectedService.duration, bookings, operatorSchedules);
  }, [selectedDate, effectiveOperatorId, selectedService, bookings, operatorSchedules]);

  // Auto-find client by phone
  const findClientByPhone = (phone: string): Client | undefined => {
    return clients.find(c => c.phone.replace(/\s/g, '') === phone.replace(/\s/g, ''));
  };

  const handlePhoneBlur = () => {
    if (clientPhone.length >= 8) {
      const existing = findClientByPhone(clientPhone);
      if (existing) {
        setClientName(existing.name);
        setClientEmail(existing.email || '');
      }
    }
  };

  const dateOptions = useMemo(() => {
    const dates: { value: string; label: string; dayName: string }[] = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dayOfWeek = d.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 1) {
        const iso = d.toISOString().split('T')[0];
        dates.push({
          value: iso,
          label: d.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }),
          dayName: d.toLocaleDateString('it-IT', { weekday: 'short' })
        });
      }
    }
    return dates;
  }, []);

  const resetForm = useCallback(() => {
    setStep(1);
    setSelectedServiceId('');
    setSelectedOperatorId('');
    setSelectedDate('');
    setSelectedTime('');
    setClientName('');
    setClientPhone('');
    setClientEmail('');
    setNotes('');
  }, []);

  // Conferma "paga in sede": nessun pagamento online, nessun dato carta.
  const handleConfirmBooking = () => {
    let clientId = '';
    const existing = findClientByPhone(clientPhone);
    if (existing) {
      clientId = existing.id;
    } else {
      const newClient = addClient({ name: clientName, phone: clientPhone, email: clientEmail, birthday: '', preferences: '' });
      clientId = newClient.id;
    }

    if (!selectedService || !selectedOperator || !selectedDate || !selectedTime) return;

    const endTime = calculateEndTime(selectedTime, selectedService.duration);

    const bookingData: Omit<Booking, 'id' | 'createdAt'> = {
      clientId,
      operatorId: selectedOperator.id,
      serviceId: selectedService.id,
      date: selectedDate,
      startTime: selectedTime,
      endTime,
      status: 'confirmed',
      clientName,
      clientPhone,
      clientEmail,
      totalPrice: selectedService.price,
      notes
    };

    addBooking(bookingData);
    setStep(6);
    toast.success('Prenotazione confermata! Il pagamento avverrà in sede.');
  };

  const canProceedToSummary = clientName.trim().length > 1 && clientPhone.trim().length >= 8;

  return (
    <div className="mx-auto max-w-3xl px-5 pt-10">
      <BookingStepper steps={STEPS} current={step} />

      <div className="card-elegant p-6 md:p-8">
        {/* Titolo step (target del focus a ogni cambio passo) */}
        <div className="mb-6 flex items-center gap-3">
          {step > 1 && step < 6 && (
            <button
              onClick={() => setStep((step - 1) as Step)}
              aria-label="Torna al passo precedente"
              className="flex h-9 w-9 items-center justify-center rounded-full text-warmGray transition-colors hover:bg-creamDeep hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-3xl text-charcoal focus:outline-none"
          >
            {STEP_TITLES[step]}
          </h2>
        </div>

        {/* STEP 1: Servizio */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Categorie">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => { setSelectedCategory(cat); setSelectedServiceId(''); }}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
                    ${selectedCategory === cat ? 'border-charcoal bg-charcoal text-cream' : 'border-charcoal/15 text-warmGray hover:border-gold'}`}
                >
                  {CATEGORY_LABELS[cat] || cat}
                </button>
              ))}
            </div>

            <div className="grid gap-2" role="radiogroup" aria-label="Servizi disponibili">
              {filteredServices.map(service => {
                const selected = selectedServiceId === service.id;
                return (
                  <button
                    key={service.id}
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedServiceId(service.id)}
                    className={`flex items-center justify-between rounded-xl border-2 p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
                      ${selected ? 'border-gold bg-goldTint/50 shadow-card' : 'border-charcoal/10 bg-white hover:border-gold/50'}`}
                  >
                    <div>
                      <h3 className="font-display text-xl text-charcoal">{service.name}</h3>
                      <p className="mt-0.5 font-mono text-xs text-warmGray">{service.duration}&prime;</p>
                    </div>
                    <span className="font-display text-xl text-charcoal">€ {service.price}</span>
                  </button>
                );
              })}
            </div>

            {selectedServiceId && (
              <button onClick={() => setStep(2)} className="btn-primary w-full">
                Continua
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* STEP 2: Operatore */}
        {step === 2 && (
          <div className="space-y-6">
            {selectedService && (
              <p className="text-sm text-warmGray">
                <strong className="text-charcoal">{selectedService.name}</strong> · {selectedService.duration} min · €{selectedService.price}
              </p>
            )}
            <div className="grid gap-3" role="radiogroup" aria-label="Operatori disponibili">
              {/* Nessuna preferenza sempre prima */}
              <button
                role="radio"
                aria-checked={selectedOperatorId === 'any'}
                onClick={() => setSelectedOperatorId('any')}
                className={`flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
                  ${selectedOperatorId === 'any' ? 'border-gold bg-goldTint/50 shadow-card' : 'border-charcoal/10 bg-white hover:border-gold/50'}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-goldTint font-display text-goldDeep">?</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-charcoal">Nessuna preferenza</h3>
                  <p className="text-xs text-warmGray">Ti assegneremo il primo operatore disponibile</p>
                </div>
              </button>
              {filteredOperators.map(op => {
                const selected = selectedOperatorId === op.id;
                return (
                  <button
                    key={op.id}
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedOperatorId(op.id)}
                    className={`flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
                      ${selected ? 'border-gold bg-goldTint/50 shadow-card' : 'border-charcoal/10 bg-white hover:border-gold/50'}`}
                  >
                    <Avatar name={op.name} size={48} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-charcoal">{op.name}</h3>
                      <div className="mt-0.5 flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                        <span className="text-xs text-warmGray">{String(op.rating).replace('.', ',')}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {op.specialties.map(sp => (
                          <span key={sp} className="rounded-full bg-creamDeep px-2 py-0.5 text-[10px] text-warmGray">
                            {CATEGORY_LABELS[sp] || sp}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            {selectedOperatorId && (
              <button onClick={() => setStep(3)} className="btn-primary w-full">
                Continua
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* STEP 3: Data e ora */}
        {step === 3 && (
          <div className="space-y-6">
            {selectedOperator && selectedService && (
              <div className="flex items-center gap-3 text-sm text-warmGray">
                <Avatar name={selectedOperator.name} size={28} />
                <span><strong className="text-charcoal">{selectedOperator.name}</strong> · {selectedService.name}</span>
              </div>
            )}
            <div>
              <label className="mb-2 block text-sm font-medium text-charcoal">Data</label>
              <div className="flex snap-x gap-2 overflow-x-auto pb-2" role="radiogroup" aria-label="Date disponibili">
                {dateOptions.map(d => (
                  <button
                    key={d.value}
                    role="radio"
                    aria-checked={selectedDate === d.value}
                    onClick={() => { setSelectedDate(d.value); setSelectedTime(''); }}
                    className={`w-16 flex-shrink-0 snap-start rounded-xl border-2 py-2 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
                      ${selectedDate === d.value ? 'border-gold bg-goldTint/50' : 'border-charcoal/10 bg-white hover:border-gold/50'}`}
                  >
                    <div className="text-[10px] uppercase text-warmGray">{d.dayName}</div>
                    <div className={`text-sm font-bold ${selectedDate === d.value ? 'text-goldDeep' : 'text-charcoal'}`}>{d.label}</div>
                  </button>
                ))}
              </div>
            </div>
            {selectedDate && (
              <div>
                <label className="mb-2 block text-sm font-medium text-charcoal">
                  Orari disponibili — {formatDateItalian(selectedDate)}
                </label>
                {availableSlots.length > 0 ? (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Orari disponibili">
                    {availableSlots.map(slot => {
                      const selected = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setSelectedTime(slot)}
                          className={`rounded-full border py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
                            ${selected ? 'border-gold bg-gold text-white' : 'border-gold/40 bg-white text-charcoal hover:border-gold'}`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="rounded-xl bg-creamDeep py-4 text-center text-sm text-warmGray">
                    Nessun orario disponibile per questa data
                  </p>
                )}
              </div>
            )}
            {selectedTime && (
              <button onClick={() => setStep(4)} className="btn-primary w-full">
                Continua
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* STEP 4: Dati */}
        {step === 4 && (
          <div className="space-y-6">
            <p className="text-sm text-warmGray">
              Inserisci i tuoi dati per la prenotazione. Se sei già cliente, inserisci il numero di
              telefono per recuperare i tuoi dati.
            </p>

            <div className="space-y-4">
              <div>
                <label htmlFor="bk-phone" className="mb-1 block text-sm font-medium text-charcoal">Telefono *</label>
                <input
                  id="bk-phone"
                  type="tel"
                  autoComplete="tel"
                  value={clientPhone}
                  onChange={e => setClientPhone(e.target.value)}
                  onBlur={handlePhoneBlur}
                  className={inputClass}
                  placeholder="+39 333 123 4567"
                />
              </div>
              <div>
                <label htmlFor="bk-name" className="mb-1 block text-sm font-medium text-charcoal">Nome e Cognome *</label>
                <input
                  id="bk-name"
                  type="text"
                  autoComplete="name"
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  className={inputClass}
                  placeholder="Mario Rossi"
                />
              </div>
              <div>
                <label htmlFor="bk-email" className="mb-1 block text-sm font-medium text-charcoal">Email (opzionale)</label>
                <input
                  id="bk-email"
                  type="email"
                  autoComplete="email"
                  value={clientEmail}
                  onChange={e => setClientEmail(e.target.value)}
                  className={inputClass}
                  placeholder="email@esempio.it"
                />
              </div>
              <div>
                <label htmlFor="bk-notes" className="mb-1 block text-sm font-medium text-charcoal">Note (opzionale)</label>
                <textarea
                  id="bk-notes"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className={`${inputClass} resize-none`}
                  rows={2}
                  placeholder="Note speciali..."
                />
              </div>
            </div>

            {canProceedToSummary && (
              <button onClick={() => setStep(5)} className="btn-primary w-full">
                Vai al riepilogo
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* STEP 5: Riepilogo + conferma "paga in sede" (NESSUN dato carta) */}
        {step === 5 && selectedService && selectedOperator && selectedDate && selectedTime && (
          <div className="space-y-6">
            {/* Summary */}
            <div className="rounded-2xl bg-blush p-6">
              <h3 className="font-display text-2xl text-charcoal">{selectedService.name}</h3>
              <p className="mt-1 text-sm text-warmGray">
                {selectedService.duration} min · €{selectedService.price}
              </p>
              <div className="gold-line my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-warmGray">Operatore</span><span className="font-medium text-charcoal">{selectedOperator.name}</span></div>
                <div className="flex justify-between"><span className="text-warmGray">Data</span><span className="font-medium text-charcoal">{formatDateItalian(selectedDate)}</span></div>
                <div className="flex justify-between"><span className="text-warmGray">Orario</span><span className="font-medium text-charcoal">{selectedTime} – {calculateEndTime(selectedTime, selectedService.duration)}</span></div>
                <div className="flex justify-between"><span className="text-warmGray">Cliente</span><span className="font-medium text-charcoal">{clientName}</span></div>
              </div>
              <div className="gold-line my-4" />
              <div className="flex items-center justify-between">
                <span className="font-medium text-charcoal">Totale da pagare in sede</span>
                <span className="font-display text-3xl text-charcoal">€ {selectedService.price}</span>
              </div>
            </div>

            {/* Paga in sede */}
            <div className="space-y-4 rounded-2xl border border-charcoal/10 bg-white p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-goldTint text-goldDeep">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Paghi direttamente in sede</h3>
                  <p className="mt-1 text-xs text-warmGray">
                    Nessun pagamento online richiesto: confermi la prenotazione e saldi
                    comodamente al salone il giorno dell&apos;appuntamento.
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] text-warmGray">
                    <Info className="h-3 w-3" />
                    Non ti chiederemo mai i dati della carta qui.
                  </p>
                </div>
              </div>

              {/* TODO (Fase 2): acconto online con Stripe PaymentIntent creato da una
                  Supabase Edge Function; conferma via webhook. Mai raccogliere dati
                  carta in questo client. */}
              <button onClick={handleConfirmBooking} className="btn-primary w-full">
                Conferma prenotazione — paghi in sede
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: Conferma */}
        {step === 6 && (
          <div className="space-y-6 py-4 text-center">
            <div className="mx-auto flex h-20 w-20 animate-scale-in items-center justify-center rounded-full bg-success">
              <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-warmGray">
              Grazie {clientName}, il tuo appuntamento è confermato. Pagherai in sede.
            </p>

            <div className="mx-auto max-w-sm space-y-2 rounded-xl border border-charcoal/10 bg-white p-4 text-left text-sm">
              <div className="flex justify-between"><span className="text-warmGray">Servizio</span><span className="font-medium text-charcoal">{selectedService?.name}</span></div>
              <div className="flex justify-between"><span className="text-warmGray">Data</span><span className="font-medium text-charcoal">{selectedDate && formatDateItalian(selectedDate)}</span></div>
              <div className="flex justify-between"><span className="text-warmGray">Ora</span><span className="font-medium text-charcoal">{selectedTime}</span></div>
              <div className="flex justify-between"><span className="text-warmGray">Operatore</span><span className="font-medium text-charcoal">{selectedOperator?.name}</span></div>
              <div className="flex justify-between border-t border-charcoal/10 pt-2"><span className="text-warmGray">Da pagare in sede</span><span className="font-display text-lg text-charcoal">€ {selectedService?.price}</span></div>
            </div>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/area-cliente" className="btn-primary">
                Vai all&apos;area cliente
              </Link>
              <button onClick={resetForm} className="btn-secondary">
                Nuova prenotazione
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingFlow;
