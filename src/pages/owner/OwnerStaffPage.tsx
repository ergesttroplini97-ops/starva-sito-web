// ============================================
// OWNER STAFF PAGE - /gestionale/dipendenti
// Card operatori + orario settimanale + prenotazioni recenti.
// ============================================

import React, { useState } from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import { useAppState } from '@/state/AppStateContext';
import type { Operator } from '@/types';
import { Avatar } from '@/components/Avatar';
import { CATEGORY_LABELS } from '@/lib/data';
import PageHeader from '@/components/PageHeader';

const DAYS = [
  { key: 'monday', label: 'Lunedì' },
  { key: 'tuesday', label: 'Martedì' },
  { key: 'wednesday', label: 'Mercoledì' },
  { key: 'thursday', label: 'Giovedì' },
  { key: 'friday', label: 'Venerdì' },
  { key: 'saturday', label: 'Sabato' },
  { key: 'sunday', label: 'Domenica' },
];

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

const OwnerStaffPage: React.FC = () => {
  const { state } = useAppState();
  const { salon, bookings, operatorSchedules } = state;
  const operators = salon.operators;

  const [selectedOp, setSelectedOp] = useState<Operator | null>(null);

  const getOperatorStats = (opId: string) => {
    const opBookings = bookings.filter(b => b.operatorId === opId && b.status !== 'cancelled');
    const revenue = opBookings.reduce((s, b) => s + b.totalPrice, 0);
    const today = new Date().toISOString().split('T')[0];
    const todayCount = opBookings.filter(b => b.date === today).length;
    return { totalBookings: opBookings.length, revenue, todayCount };
  };

  if (selectedOp) {
    const recentBookings = bookings
      .filter(b => b.operatorId === selectedOp.id)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 8);

    return (
      <div className="space-y-6 pb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedOp(null)}
            aria-label="Torna alla lista dipendenti"
            className="flex h-9 w-9 items-center justify-center rounded-full text-warmGray transition-colors hover:bg-creamDeep hover:text-charcoal"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <PageHeader eyebrow="GESTIONALE" title="Profilo dipendente" />
        </div>

        <div className="rounded-2xl border border-charcoal/5 bg-white p-6 shadow-card">
          <div className="flex flex-wrap items-start gap-5">
            <Avatar name={selectedOp.name} size={72} />
            <div className="flex-1">
              <h3 className="font-display text-2xl text-charcoal">{selectedOp.name}</h3>
              <div className="mt-1 flex items-center gap-1">
                <Star className="h-4 w-4 fill-gold text-gold" />
                <span className="text-sm font-medium text-charcoal">
                  {String(selectedOp.rating).replace('.', ',')}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedOp.specialties.map(sp => (
                  <span
                    key={sp}
                    className="rounded-full bg-goldTint px-3 py-1 text-xs font-medium text-goldDeep"
                  >
                    {CATEGORY_LABELS[sp] || sp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-charcoal/5 bg-white p-6 shadow-card">
          <h3 className="font-display text-xl text-charcoal">Orario settimanale</h3>
          <div className="mt-4 space-y-1">
            {DAYS.map(d => {
              const sched = operatorSchedules[selectedOp.id]?.[d.key];
              const isOn = sched?.status === 'on';
              return (
                <div
                  key={d.key}
                  className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-creamDeep"
                >
                  <div className="w-24 text-sm font-medium text-charcoal">{d.label}</div>
                  <div className="flex-1">
                    {isOn ? (
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-sm font-medium text-success">Lavoro</span>
                        <span className="font-mono text-sm text-charcoal">
                          {sched?.start} - {sched?.end}
                        </span>
                        {sched?.breaks && sched.breaks.length > 0 && (
                          <span className="text-[10px] text-warmGray">
                            Pausa: {sched.breaks.map(b => `${b.start}-${b.end}`).join(', ')}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-sm text-warmGray">Riposo</span>
                    )}
                  </div>
                  <div className={`h-2.5 w-2.5 rounded-full ${isOn ? 'bg-success' : 'bg-charcoal/20'}`} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-charcoal/5 bg-white p-6 shadow-card">
          <h3 className="font-display text-xl text-charcoal">Prenotazioni recenti</h3>
          {recentBookings.length > 0 ? (
            <div className="mt-3 space-y-2">
              {recentBookings.map(b => (
                <div key={b.id} className="flex items-center justify-between rounded-xl bg-creamDeep p-3">
                  <div>
                    <p className="text-sm font-medium text-charcoal">{b.clientName}</p>
                    <p className="font-mono text-xs text-warmGray">
                      {b.startTime} · {b.date}
                    </p>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(b.status)}
                    <p className="mt-0.5 font-display text-sm text-charcoal">€ {b.totalPrice}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-6 text-center text-sm text-warmGray">Nessuna prenotazione</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        eyebrow="GESTIONALE"
        title="Dipendenti"
        subtitle={`${operators.length} operatori attivi`}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {operators.map(op => {
          const stats = getOperatorStats(op.id);
          const sched = operatorSchedules[op.id];
          return (
            <button
              key={op.id}
              onClick={() => setSelectedOp(op)}
              className="rounded-2xl border border-charcoal/5 bg-white p-5 text-left shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="flex items-start gap-4">
                <Avatar name={op.name} size={52} />
                <div className="flex-1">
                  <h3 className="font-bold text-charcoal">{op.name}</h3>
                  <div className="mt-0.5 flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                    <span className="text-xs text-warmGray">{String(op.rating).replace('.', ',')}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {op.specialties.map(sp => (
                      <span key={sp} className="rounded-full bg-creamDeep px-2 py-0.5 text-[10px] text-warmGray">
                        {CATEGORY_LABELS[sp] || sp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-charcoal/5 pt-4">
                <div className="text-center">
                  <p className="text-[10px] text-warmGray">Prenotazioni</p>
                  <p className="font-display text-lg text-charcoal">{stats.totalBookings}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-warmGray">Fatturato</p>
                  <p className="font-display text-lg text-goldDeep">€ {stats.revenue}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-warmGray">Oggi</p>
                  <p className="font-display text-lg text-charcoal">{stats.todayCount}</p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {DAYS.slice(1, 6).map(d => {
                  const daySched = sched?.[d.key];
                  const isOn = daySched?.status === 'on';
                  return (
                    <span
                      key={d.key}
                      className={`rounded px-1.5 py-0.5 text-[9px] ${
                        isOn ? 'bg-success/10 text-success' : 'bg-charcoal/5 text-warmGray/60'
                      }`}
                    >
                      {d.label.substring(0, 3)}
                    </span>
                  );
                })}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OwnerStaffPage;
