// ============================================
// OWNER CALENDAR PAGE - /gestionale/calendario
// Vista settimanale Lun-Sab con slot colorati per stato,
// filtro operatore e dettaglio prenotazione (dialog).
// ============================================

import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { useAppState } from '@/state/AppStateContext';
import type { Booking } from '@/types';
import { toISODate, formatDateItalian, getWeekDates } from '@/lib/booking';
import { Avatar } from '@/components/Avatar';
import PageHeader from '@/components/PageHeader';

const START_HOUR = 8;
const END_HOUR = 22;
const HOUR_HEIGHT = 56;
const TOTAL_HEIGHT = (END_HOUR - START_HOUR) * HOUR_HEIGHT;

const timeToY = (time: string): number => {
  const [h, m] = time.split(':').map(Number);
  return ((h - START_HOUR) * 60 + m) / 60 * HOUR_HEIGHT;
};

const formatDateShort = (dateStr: string): string => {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
};

// Palette operatori (max 4 colori + neutri, vedi DESIGN_PLAN §4.5)
const OPERATOR_TINTS = ['#D4AF3722', '#D8AFA022', '#9DB5A022', '#8FA3B822', '#9A7B1E22', '#6E666022', '#C9B8A322'];

const getStatusColor = (s: string) => {
  switch (s) {
    case 'confirmed':
      return { bg: 'bg-gold', label: 'Confermata' };
    case 'completed':
      return { bg: 'bg-success', label: 'Completata' };
    case 'no-show':
      return { bg: 'bg-danger', label: 'No Show' };
    default:
      return { bg: 'bg-warmGray', label: s };
  }
};

const OwnerCalendarPage: React.FC = () => {
  const { state, updateBookingStatus, deleteBooking } = useAppState();
  const { salon, bookings, operatorSchedules } = state;

  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [selectedOperatorFilter, setSelectedOperatorFilter] = useState<string>('all');

  const weekDates = useMemo(() => getWeekDates(currentWeek), [currentWeek]);
  const dayNames = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];

  const navigateWeek = (dir: number) => {
    const d = new Date(currentWeek);
    d.setDate(d.getDate() + dir * 7);
    setCurrentWeek(d);
  };

  const getDayBookings = (date: string): Booking[] => {
    let list = bookings.filter(b => b.date === date && b.status !== 'cancelled');
    if (selectedOperatorFilter !== 'all') {
      list = list.filter(b => b.operatorId === selectedOperatorFilter);
    }
    return list.sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const getOperatorDaySchedule = (opId: string, dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayKey = days[date.getDay()];
    return operatorSchedules[opId]?.[dayKey];
  };

  const handleDelete = (booking: Booking) => {
    if (confirm('Eliminare questa prenotazione?')) {
      deleteBooking(booking.id);
      setSelectedBooking(null);
      toast.success('Prenotazione eliminata');
    }
  };

  const handleStatus = (booking: Booking, status: Booking['status']) => {
    updateBookingStatus(booking.id, status);
    setSelectedBooking(null);
    toast.success('Stato aggiornato');
  };

  return (
    <div className="space-y-4 pb-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <PageHeader
          eyebrow="GESTIONALE"
          title="Calendario"
          subtitle={`${formatDateShort(toISODate(weekDates[0]))} — ${formatDateShort(toISODate(weekDates[5]))}`}
        />
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateWeek(-1)}
            aria-label="Settimana precedente"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-charcoal/15 transition-colors hover:border-gold"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentWeek(new Date())}
            className="rounded-xl border border-charcoal/15 px-3 py-2 text-sm font-medium text-charcoal transition-colors hover:border-gold"
          >
            Oggi
          </button>
          <button
            onClick={() => navigateWeek(1)}
            aria-label="Settimana successiva"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-charcoal/15 transition-colors hover:border-gold"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Filtro operatore */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedOperatorFilter('all')}
          className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors
            ${selectedOperatorFilter === 'all' ? 'border-charcoal bg-charcoal text-cream' : 'border-charcoal/15 bg-white text-warmGray hover:border-gold'}`}
        >
          Tutti i dipendenti
        </button>
        {salon.operators.map(op => (
          <button
            key={op.id}
            onClick={() => setSelectedOperatorFilter(op.id)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-2 text-sm font-medium transition-colors
              ${selectedOperatorFilter === op.id ? 'border-charcoal bg-charcoal text-cream' : 'border-charcoal/15 bg-white text-warmGray hover:border-gold'}`}
          >
            <Avatar name={op.name} size={20} />
            {op.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Griglia calendario */}
      <div className="overflow-x-auto rounded-2xl border border-charcoal/5 bg-white shadow-card">
        <div className="min-w-[800px]">
          {/* Header giorni */}
          <div className="mb-px grid grid-cols-[56px_1fr_1fr_1fr_1fr_1fr_1fr] gap-px">
            <div />
            {weekDates.map((date, i) => {
              const iso = toISODate(date);
              const isToday = iso === toISODate(new Date());
              const count = getDayBookings(iso).length;
              return (
                <div
                  key={i}
                  className={`rounded-t-lg py-2 text-center ${isToday ? 'bg-gold text-white' : 'bg-white text-charcoal'}`}
                >
                  <div className="text-[10px] uppercase opacity-70">{dayNames[i]}</div>
                  <div className="text-sm font-bold">{date.getDate()}</div>
                  {count > 0 && <div className="text-[9px] opacity-70">{count} app.</div>}
                </div>
              );
            })}
          </div>

          {/* Corpo */}
          <div className="grid grid-cols-[56px_1fr_1fr_1fr_1fr_1fr_1fr] gap-px bg-charcoal/5">
            {/* Colonna orari */}
            <div className="relative bg-creamDeep" style={{ height: TOTAL_HEIGHT }}>
              {Array.from({ length: END_HOUR - START_HOUR }, (_, i) => (
                <div
                  key={i}
                  className="absolute right-1 font-mono text-[10px] text-warmGray"
                  style={{ top: i * HOUR_HEIGHT - 6 }}
                >
                  {String(i + START_HOUR).padStart(2, '0')}:00
                </div>
              ))}
            </div>

            {weekDates.map((date, dayIdx) => {
              const iso = toISODate(date);
              const isToday = iso === toISODate(new Date());
              const dayBookings = getDayBookings(iso);

              const workHourOverlays: { start: number; end: number; color: string }[] = [];
              if (selectedOperatorFilter === 'all') {
                salon.operators.forEach((op, idx) => {
                  const sched = getOperatorDaySchedule(op.id, iso);
                  if (sched && sched.status === 'on' && sched.start && sched.end) {
                    workHourOverlays.push({
                      start: timeToY(sched.start),
                      end: timeToY(sched.end),
                      color: OPERATOR_TINTS[idx % OPERATOR_TINTS.length]
                    });
                  }
                });
              } else {
                const sched = getOperatorDaySchedule(selectedOperatorFilter, iso);
                if (sched && sched.status === 'on' && sched.start && sched.end) {
                  workHourOverlays.push({
                    start: timeToY(sched.start),
                    end: timeToY(sched.end),
                    color: '#D4AF3715'
                  });
                }
              }

              return (
                <div
                  key={dayIdx}
                  className={`relative ${isToday ? 'bg-goldTint/30' : 'bg-white'}`}
                  style={{ height: TOTAL_HEIGHT }}
                >
                  {Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => (
                    <div
                      key={i}
                      className="absolute left-0 right-0 border-t border-charcoal/5"
                      style={{ top: i * HOUR_HEIGHT }}
                    />
                  ))}

                  {workHourOverlays.map((w, i) => (
                    <div
                      key={i}
                      className="absolute left-0 right-0"
                      style={{ top: w.start, height: w.end - w.start, backgroundColor: w.color }}
                    />
                  ))}

                  {dayBookings.map(b => {
                    const top = timeToY(b.startTime);
                    const bottom = timeToY(b.endTime);
                    const height = Math.max(bottom - top, 28);
                    const op = salon.operators.find(o => o.id === b.operatorId);
                    const svc = salon.services.find(s => s.id === b.serviceId);
                    const status = getStatusColor(b.status);

                    return (
                      <button
                        key={b.id}
                        onClick={() => setSelectedBooking(b)}
                        className={`absolute left-0.5 right-0.5 overflow-hidden rounded-lg text-left shadow-sm transition-all hover:brightness-110 ${status.bg}`}
                        style={{ top, height, zIndex: 10 }}
                      >
                        <div className="px-1.5 py-0.5 leading-tight text-white">
                          <div className="truncate text-[11px] font-bold">{b.clientName}</div>
                          {height > 32 && <div className="truncate text-[10px] opacity-90">{svc?.name}</div>}
                          {height > 42 && (
                            <div className="mt-0.5 flex items-center justify-between">
                              <span className="text-[9px] opacity-75">{b.startTime}-{b.endTime}</span>
                              {selectedOperatorFilter === 'all' && op && (
                                <span className="text-[9px] font-semibold opacity-90">
                                  {op.name.split(' ')[0]}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legenda */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-warmGray">
        <span className="font-medium">Stato:</span>
        {[
          { color: '#D4AF37', label: 'Confermata' },
          { color: '#2F7D5B', label: 'Completata' },
          { color: '#B23A3A', label: 'No Show' }
        ].map(item => (
          <span key={item.label} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            {item.label}
          </span>
        ))}
        <span className="ml-4 text-warmGray/70">Sfondo colorato = orario lavorativo del dipendente</span>
      </div>

      {/* Dettaglio prenotazione */}
      {selectedBooking && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setSelectedBooking(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Dettaglio prenotazione"
            className="relative mx-4 w-full max-w-md rounded-2xl bg-white p-6 shadow-lift"
          >
            <button
              onClick={() => setSelectedBooking(null)}
              aria-label="Chiudi dettaglio"
              className="absolute right-4 top-4 text-warmGray transition-colors hover:text-charcoal"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-display text-xl text-charcoal">Dettaglio prenotazione</h3>

            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between"><span className="text-warmGray">Cliente</span><span className="font-medium text-charcoal">{selectedBooking.clientName}</span></div>
              <div className="flex justify-between"><span className="text-warmGray">Telefono</span><span className="font-medium text-charcoal">{selectedBooking.clientPhone}</span></div>
              <div className="flex justify-between"><span className="text-warmGray">Servizio</span><span className="font-medium text-charcoal">{salon.services.find(s => s.id === selectedBooking.serviceId)?.name}</span></div>
              <div className="flex justify-between"><span className="text-warmGray">Operatore</span><span className="font-medium text-charcoal">{salon.operators.find(o => o.id === selectedBooking.operatorId)?.name}</span></div>
              <div className="flex justify-between"><span className="text-warmGray">Data</span><span className="font-medium text-charcoal">{formatDateItalian(selectedBooking.date)}</span></div>
              <div className="flex justify-between"><span className="text-warmGray">Orario</span><span className="font-medium text-charcoal">{selectedBooking.startTime} - {selectedBooking.endTime}</span></div>
              <div className="flex justify-between"><span className="text-warmGray">Prezzo</span><span className="font-display text-base text-charcoal">€ {selectedBooking.totalPrice}</span></div>
              <div className="flex items-center justify-between">
                <span className="text-warmGray">Stato</span>
                <span className={`rounded-full px-2 py-0.5 text-xs text-white ${getStatusColor(selectedBooking.status).bg}`}>
                  {getStatusColor(selectedBooking.status).label}
                </span>
              </div>
              {selectedBooking.notes && (
                <div className="rounded-lg bg-creamDeep p-2 text-xs text-warmGray">
                  <strong>Note:</strong> {selectedBooking.notes}
                </div>
              )}
            </div>

            <div className="mt-5 flex gap-2">
              {selectedBooking.status === 'confirmed' && (
                <>
                  <button
                    onClick={() => handleStatus(selectedBooking, 'completed')}
                    className="flex-1 rounded-xl bg-success py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-110"
                  >
                    Completata
                  </button>
                  <button
                    onClick={() => handleStatus(selectedBooking, 'no-show')}
                    className="flex-1 rounded-xl bg-danger py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-110"
                  >
                    No Show
                  </button>
                </>
              )}
              <button
                onClick={() => handleDelete(selectedBooking)}
                aria-label="Elimina prenotazione"
                className="rounded-xl border border-danger/40 px-4 py-2.5 text-danger transition-colors hover:bg-danger/10"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerCalendarPage;
