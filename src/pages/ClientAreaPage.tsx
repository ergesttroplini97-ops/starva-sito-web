// ============================================
// CLIENT AREA PAGE - /area-cliente
// Profilo cliente: ricerca per telefono, KPI, prossimo appuntamento, storico.
// ============================================

import React, { useState, useMemo } from 'react';
import { Calendar, Coins, Search, Star, TrendingUp } from 'lucide-react';
import { useAppState } from '@/state/AppStateContext';
import { formatDateItalian } from '@/lib/booking';
import { Avatar } from '@/components/Avatar';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';

const LOYALTY_TARGET = 50; // soglia premio punti fedelta'

const ClientAreaPage: React.FC = () => {
  const { state } = useAppState();
  const { clients, bookings, salon } = state;

  const [searchPhone, setSearchPhone] = useState('');
  const [searched, setSearched] = useState(false);

  const matchedClient = useMemo(() => {
    if (!searchPhone || searchPhone.replace(/\s/g, '').length < 8) return null;
    return (
      clients.find(c => c.phone.replace(/\s/g, '').includes(searchPhone.replace(/\s/g, ''))) || null
    );
  }, [searchPhone, clients]);

  const clientBookings = useMemo(() => {
    if (!matchedClient) return [];
    return bookings
      .filter(b => b.clientId === matchedClient.id)
      .sort((a, b) => b.date.localeCompare(a.date) || b.startTime.localeCompare(a.startTime));
  }, [matchedClient, bookings]);

  const todayIso = new Date().toISOString().split('T')[0];
  const upcomingBookings = clientBookings.filter(b => b.status === 'confirmed' && b.date >= todayIso);

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      confirmed: 'bg-goldTint text-goldDeep',
      completed: 'bg-success/10 text-success',
      cancelled: 'bg-danger/10 text-danger',
      'no-show': 'bg-warmGray/10 text-warmGray'
    };
    const labels: Record<string, string> = {
      confirmed: 'Confermata',
      completed: 'Completata',
      cancelled: 'Cancellata',
      'no-show': 'No Show'
    };
    return (
      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${styles[status] || ''}`}>
        {labels[status] || status}
      </span>
    );
  };

  const lastFeedbackService = matchedClient?.feedback[matchedClient.feedback.length - 1];

  return (
    <div className="mx-auto max-w-5xl px-5 pt-10 md:px-8">
      <PageHeader
        eyebrow="AREA CLIENTE"
        title="Il tuo profilo"
        subtitle="Storico appuntamenti, punti fedeltà e prossime visite."
      />

      {/* Ricerca per telefono */}
      <div className="card-elegant p-6">
        <label htmlFor="ca-phone" className="mb-2 block text-sm font-medium text-charcoal">
          Inserisci il tuo numero di telefono per visualizzare il profilo
        </label>
        <div className="flex gap-2">
          <input
            id="ca-phone"
            type="tel"
            autoComplete="tel"
            value={searchPhone}
            onChange={e => setSearchPhone(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && setSearched(true)}
            placeholder="+39 333 123 4567"
            className="flex-1 rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-warmGray/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          />
          <button onClick={() => setSearched(true)} className="btn-primary !px-5">
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Cerca</span>
          </button>
        </div>
      </div>

      {/* Non trovato */}
      {searched && !matchedClient && (
        <div className="card-elegant mt-6 p-10 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-creamDeep">
            <Search className="h-6 w-6 text-warmGray" />
          </div>
          <p className="text-sm text-warmGray">Nessun cliente trovato con questo numero.</p>
          <p className="mt-1 text-xs text-warmGray/70">
            Effettua una prenotazione per creare il tuo profilo.
          </p>
        </div>
      )}

      {/* Profilo */}
      {matchedClient && (
        <div className="mt-8 space-y-8">
          {/* Header profilo */}
          <div className="card-elegant flex flex-wrap items-center gap-4 p-6">
            <Avatar name={matchedClient.name} size={64} />
            <div className="flex-1">
              <h2 className="font-display text-2xl text-charcoal">{matchedClient.name}</h2>
              <p className="text-sm text-warmGray">{matchedClient.phone}</p>
              {matchedClient.lastVisit && (
                <p className="mt-0.5 font-mono text-xs text-warmGray">
                  Cliente dal {formatDateItalian(matchedClient.lastVisit)}
                </p>
              )}
            </div>
            <span className="rounded-full bg-goldTint px-4 py-1.5 text-sm font-semibold text-goldDeep">
              {matchedClient.loyaltyPoints} punti
            </span>
          </div>

          {/* KPI */}
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              label="Punti fedeltà"
              value={matchedClient.loyaltyPoints}
              sub={`Soglia premio: ${LOYALTY_TARGET}`}
              icon={<Coins className="h-5 w-5" />}
            >
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-creamDeep">
                <div
                  className="h-full rounded-full bg-gold transition-all duration-500"
                  style={{ width: `${Math.min((matchedClient.loyaltyPoints / LOYALTY_TARGET) * 100, 100)}%` }}
                />
              </div>
            </StatCard>
            <StatCard
              label="Visite"
              value={matchedClient.visitCount}
              icon={<Calendar className="h-5 w-5" />}
            />
            <StatCard
              label="Totale speso"
              value={`€ ${matchedClient.totalSpent}`}
              icon={<TrendingUp className="h-5 w-5" />}
            />
          </div>

          {/* Prossimo appuntamento */}
          {upcomingBookings.length > 0 && (
            <div className="rounded-2xl bg-blush p-6 md:p-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-goldDeep">
                Prossimo appuntamento
              </h3>
              {upcomingBookings.slice(0, 1).map(b => {
                const svc = salon.services.find(s => s.id === b.serviceId);
                const op = salon.operators.find(o => o.id === b.operatorId);
                return (
                  <div key={b.id} className="mt-3 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-3xl text-charcoal">{formatDateItalian(b.date)}</p>
                      <p className="mt-1 text-sm text-warmGray">
                        ore {b.startTime} · {svc?.name} · con {op?.name}
                      </p>
                    </div>
                    <span className="font-display text-2xl text-charcoal">€ {b.totalPrice}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Storico */}
          <div className="card-elegant p-6 md:p-8">
            <h3 className="font-display text-2xl text-charcoal">Storico appuntamenti</h3>
            {clientBookings.length > 0 ? (
              <div className="mt-4 divide-y divide-charcoal/5">
                {clientBookings.map(b => {
                  const svc = salon.services.find(s => s.id === b.serviceId);
                  const op = salon.operators.find(o => o.id === b.operatorId);
                  return (
                    <div key={b.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-charcoal">{svc?.name || b.serviceId}</p>
                        <p className="font-mono text-xs text-warmGray">
                          {formatDateItalian(b.date)} · {b.startTime} · {op?.name}
                        </p>
                      </div>
                      <div className="flex flex-shrink-0 items-center gap-3">
                        {getStatusBadge(b.status)}
                        <span className="font-display text-base text-charcoal">€ {b.totalPrice}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="mt-4 py-4 text-center text-sm text-warmGray">Nessuna prenotazione trovata.</p>
            )}
          </div>

          {/* Feedback ultima visita */}
          {lastFeedbackService && (
            <div className="card-elegant p-6 md:p-8">
              <h3 className="font-display text-2xl text-charcoal">Il tuo ultimo feedback</h3>
              <div className="mt-3 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < lastFeedbackService.rating ? 'fill-gold text-gold' : 'text-charcoal/20'}`}
                  />
                ))}
              </div>
              {lastFeedbackService.comment && (
                <p className="mt-2 italic text-warmGray">&ldquo;{lastFeedbackService.comment}&rdquo;</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ClientAreaPage;
