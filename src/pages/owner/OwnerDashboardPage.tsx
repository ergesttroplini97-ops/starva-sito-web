// ============================================
// OWNER DASHBOARD PAGE - /gestionale
// KPI + prossimi 7 giorni + grafico settimanale (recharts)
// ============================================

import React, { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { CalendarDays, Coins, Users, UserCheck } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useAppState } from '@/state/AppStateContext';
import { formatDateItalian, toISODate, getMonthlyStats } from '@/lib/booking';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '@/lib/data';
import { Avatar } from '@/components/Avatar';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';

const OwnerDashboardPage: React.FC = () => {
  const { state } = useAppState();
  const { salon, bookings, clients } = state;

  const today = toISODate(new Date());
  const [selectedDate, setSelectedDate] = useState(today);

  const dayBookings = useMemo(
    () =>
      bookings
        .filter(b => b.date === selectedDate && b.status === 'confirmed')
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [bookings, selectedDate]
  );

  const todayCount = useMemo(
    () => bookings.filter(b => b.date === today && b.status === 'confirmed').length,
    [bookings, today]
  );

  const stats = useMemo(() => {
    const d = new Date();
    return getMonthlyStats(bookings, d.getMonth(), d.getFullYear(), salon.services);
  }, [bookings, salon.services]);

  const next7Days = useMemo(() => {
    const days: { date: string; label: string; dayNum: string; isToday: boolean; count: number }[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const iso = toISODate(d);
      const count = bookings.filter(b => b.date === iso && b.status === 'confirmed').length;
      days.push({
        date: iso,
        label: d.toLocaleDateString('it-IT', { weekday: 'short' }),
        dayNum: d.toLocaleDateString('it-IT', { day: 'numeric' }),
        isToday: i === 0,
        count
      });
    }
    return days;
  }, [bookings]);

  const chartData = useMemo(
    () =>
      stats.weeklyData.map((w, i) => ({
        name: `Sett. ${i + 1}`,
        fatturato: w.revenue,
        prenotazioni: w.bookings,
      })),
    [stats.weeklyData]
  );

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        eyebrow="GESTIONALE"
        title="Panoramica"
        subtitle={`${salon.name} · ${formatDateItalian(today)}`}
      />

      {/* KPI */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Prenotazioni oggi"
          value={todayCount}
          sub="confermate"
          icon={<CalendarDays className="h-5 w-5" />}
        />
        <StatCard
          label="Fatturato mese"
          value={`€ ${stats.totalRevenue}`}
          sub={`${stats.totalBookings} prenotazioni`}
          icon={<Coins className="h-5 w-5" />}
        />
        <StatCard
          label="Clienti totali"
          value={clients.length}
          icon={<Users className="h-5 w-5" />}
        />
        <StatCard
          label="Dipendenti"
          value={salon.operators.length}
          sub="attivi"
          icon={<UserCheck className="h-5 w-5" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Prossimi 7 giorni */}
        <div className="rounded-2xl border border-charcoal/5 bg-white p-5 shadow-card lg:col-span-2">
          <h3 className="font-display text-xl text-charcoal">Prossimi 7 giorni</h3>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {next7Days.map(day => (
              <button
                key={day.date}
                onClick={() => setSelectedDate(day.date)}
                className={`min-w-[64px] flex-1 rounded-xl border-2 py-2.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
                  ${selectedDate === day.date
                    ? 'border-gold bg-goldTint/50'
                    : 'border-charcoal/10 bg-white hover:border-gold/50'}`}
              >
                <div className={`text-[10px] uppercase ${day.isToday ? 'font-bold text-goldDeep' : 'text-warmGray'}`}>
                  {day.isToday ? 'Oggi' : day.label}
                </div>
                <div className={`text-sm font-bold ${selectedDate === day.date ? 'text-goldDeep' : 'text-charcoal'}`}>
                  {day.dayNum}
                </div>
                <div className="mt-0.5 text-[10px] text-warmGray">{day.count} app.</div>
              </button>
            ))}
          </div>

          <h4 className="mt-5 text-sm font-semibold text-charcoal">
            {selectedDate === today ? 'Oggi' : formatDateItalian(selectedDate)}
          </h4>
          {dayBookings.length > 0 ? (
            <div className="mt-3 space-y-2">
              {dayBookings.map(b => {
                const op = salon.operators.find(o => o.id === b.operatorId);
                const svc = salon.services.find(s => s.id === b.serviceId);
                return (
                  <Link
                    key={b.id}
                    to="/gestionale/calendario"
                    className="flex items-center gap-3 rounded-xl border border-charcoal/10 p-3 transition-all duration-200 hover:border-gold hover:bg-goldTint/30"
                  >
                    <div className="w-14 font-mono text-sm font-bold text-charcoal">{b.startTime}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-charcoal">{b.clientName}</p>
                      <p className="text-xs text-warmGray">{svc?.name}</p>
                    </div>
                    {op && <Avatar name={op.name} size={28} />}
                    <span className="font-display text-base text-charcoal">€ {b.totalPrice}</span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center text-sm text-warmGray">
              Nessuna prenotazione per questa data
            </div>
          )}
        </div>

        {/* Colonna laterale */}
        <div className="space-y-6">
          {/* Grafico settimanale */}
          <div className="rounded-2xl border border-charcoal/5 bg-white p-5 shadow-card">
            <h3 className="font-display text-xl text-charcoal">Fatturato settimanale</h3>
            {chartData.length > 0 ? (
              <div className="mt-3 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                    <CartesianGrid stroke="rgba(35,35,35,0.08)" strokeDasharray="3 3" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6E6660', fontFamily: 'Inter' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#6E6660', fontFamily: 'Inter' }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: '1px solid rgba(35,35,35,0.1)',
                        fontSize: 12,
                        fontFamily: 'Inter',
                      }}
                      formatter={(value: number) => [`€ ${value}`, 'Fatturato']}
                    />
                    <Line
                      type="monotone"
                      dataKey="fatturato"
                      stroke="#D4AF37"
                      strokeWidth={2}
                      dot={{ r: 3, fill: '#D4AF37' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="mt-3 py-6 text-center text-sm text-warmGray">Nessun dato questo mese</p>
            )}
          </div>

          {/* Clienti top */}
          <div className="rounded-2xl border border-charcoal/5 bg-white p-5 shadow-card">
            <h3 className="font-display text-xl text-charcoal">Clienti top</h3>
            <div className="mt-3 space-y-2">
              {[...clients]
                .sort((a, b) => b.totalSpent - a.totalSpent)
                .slice(0, 5)
                .map(c => (
                  <Link
                    key={c.id}
                    to="/gestionale/clienti"
                    className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-creamDeep"
                  >
                    <Avatar name={c.name} size={32} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-charcoal">{c.name}</p>
                      <p className="text-[10px] text-warmGray">{c.visitCount} visite</p>
                    </div>
                    <span className="text-sm font-semibold text-goldDeep">€ {c.totalSpent}</span>
                  </Link>
                ))}
            </div>
          </div>

          {/* Per categoria */}
          <div className="rounded-2xl border border-charcoal/5 bg-white p-5 shadow-card">
            <h3 className="font-display text-xl text-charcoal">Per categoria</h3>
            <div className="mt-3 space-y-2">
              {Object.entries(stats.revenueByCategory).map(([cat, val]) => (
                <div key={cat} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[cat] || '#6E6660' }}
                  />
                  <span className="flex-1 text-xs text-warmGray">{CATEGORY_LABELS[cat] || cat}</span>
                  <span className="text-xs font-bold text-charcoal">€ {val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboardPage;
