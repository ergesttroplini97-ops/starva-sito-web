// ============================================
// OWNER CLIENTS PAGE - /gestionale/clienti
// CRM: ricerca, griglia clienti, dettaglio con storico.
// ============================================

import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { useAppState } from '@/state/AppStateContext';
import type { Client } from '@/types';
import { formatDateItalian } from '@/lib/booking';
import { Avatar } from '@/components/Avatar';
import PageHeader from '@/components/PageHeader';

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

const OwnerClientsPage: React.FC = () => {
  const { state } = useAppState();
  const { clients, bookings, salon } = state;
  const services = salon.services;

  const [search, setSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const filteredClients = useMemo(() => {
    if (!search) return [...clients].sort((a, b) => b.totalSpent - a.totalSpent);
    const q = search.toLowerCase();
    return clients.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.email.toLowerCase().includes(q)
    );
  }, [clients, search]);

  const getClientBookings = (clientId: string) =>
    bookings
      .filter(b => b.clientId === clientId)
      .sort((a, b) => b.date.localeCompare(a.date) || b.startTime.localeCompare(a.startTime));

  if (selectedClient) {
    const clientBookings = getClientBookings(selectedClient.id);
    return (
      <div className="space-y-6 pb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedClient(null)}
            aria-label="Torna alla lista clienti"
            className="flex h-9 w-9 items-center justify-center rounded-full text-warmGray transition-colors hover:bg-creamDeep hover:text-charcoal"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <PageHeader eyebrow="GESTIONALE" title="Profilo cliente" />
        </div>

        <div className="rounded-2xl border border-charcoal/5 bg-white p-6 shadow-card">
          <div className="flex flex-wrap items-start gap-4">
            <Avatar name={selectedClient.name} size={60} />
            <div className="flex-1">
              <h3 className="font-display text-2xl text-charcoal">{selectedClient.name}</h3>
              <p className="text-sm text-warmGray">{selectedClient.phone}</p>
              {selectedClient.email && <p className="text-sm text-warmGray">{selectedClient.email}</p>}
              {selectedClient.birthday && (
                <p className="text-sm text-warmGray">Nato/a: {formatDateItalian(selectedClient.birthday)}</p>
              )}
            </div>
            <span className="rounded-full bg-goldTint px-4 py-1.5 text-sm font-semibold text-goldDeep">
              {selectedClient.loyaltyPoints} punti
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-creamDeep p-3 text-center">
              <p className="text-[10px] uppercase text-warmGray">Visite</p>
              <p className="font-display text-xl text-charcoal">{selectedClient.visitCount}</p>
            </div>
            <div className="rounded-xl bg-creamDeep p-3 text-center">
              <p className="text-[10px] uppercase text-warmGray">Speso</p>
              <p className="font-display text-xl text-charcoal">€ {selectedClient.totalSpent}</p>
            </div>
            <div className="rounded-xl bg-creamDeep p-3 text-center">
              <p className="text-[10px] uppercase text-warmGray">Prenotazioni</p>
              <p className="font-display text-xl text-charcoal">{clientBookings.length}</p>
            </div>
          </div>
          {selectedClient.preferences && (
            <div className="mt-4 rounded-xl bg-blush p-3">
              <p className="text-xs text-warmGray">
                <strong className="text-charcoal">Preferenze:</strong> {selectedClient.preferences}
              </p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-charcoal/5 bg-white p-6 shadow-card">
          <h3 className="font-display text-xl text-charcoal">Storico servizi</h3>
          {clientBookings.length > 0 ? (
            <div className="mt-3 space-y-2">
              {clientBookings.map(b => {
                const svc = services.find(s => s.id === b.serviceId);
                return (
                  <div key={b.id} className="flex items-center justify-between rounded-xl bg-creamDeep p-3">
                    <div className="flex items-center gap-3">
                      <div className="font-mono text-sm font-bold text-charcoal">{b.startTime}</div>
                      <div>
                        <p className="text-sm text-charcoal">{svc?.name || b.serviceId}</p>
                        <p className="text-[10px] text-warmGray">{formatDateItalian(b.date)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(b.status)}
                      <p className="mt-0.5 font-display text-sm text-charcoal">€ {b.totalPrice}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="py-6 text-center text-sm text-warmGray">Nessuno storico</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <PageHeader
          eyebrow="GESTIONALE"
          title="Clienti"
          subtitle={`${clients.length} clienti registrati`}
        />
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-warmGray" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cerca cliente..."
            aria-label="Cerca cliente"
            className="w-full rounded-xl border border-charcoal/15 bg-white py-2.5 pl-9 pr-4 text-sm text-charcoal placeholder:text-warmGray/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredClients.map(client => {
          const clientBookings = getClientBookings(client.id);
          const lastBooking = clientBookings[0];
          return (
            <button
              key={client.id}
              onClick={() => setSelectedClient(client)}
              className="rounded-2xl border border-charcoal/5 bg-white p-4 text-left shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="flex items-start gap-3">
                <Avatar name={client.name} size={44} />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-charcoal">{client.name}</h3>
                  <p className="text-xs text-warmGray">{client.phone}</p>
                  {client.email && <p className="truncate text-xs text-warmGray">{client.email}</p>}
                </div>
                <span className="rounded-full bg-goldTint px-2 py-0.5 text-xs font-bold text-goldDeep">
                  {client.loyaltyPoints} pts
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-charcoal/5 pt-3">
                <div className="text-center">
                  <p className="text-[10px] text-warmGray">Visite</p>
                  <p className="text-sm font-bold text-charcoal">{client.visitCount}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-warmGray">Speso</p>
                  <p className="text-sm font-bold text-goldDeep">€ {client.totalSpent}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-warmGray">Prenotazioni</p>
                  <p className="text-sm font-bold text-charcoal">{clientBookings.length}</p>
                </div>
              </div>
              {lastBooking && (
                <div className="mt-2 text-[10px] text-warmGray">
                  Ultima: {formatDateItalian(lastBooking.date)} ·{' '}
                  {services.find(s => s.id === lastBooking.serviceId)?.name}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {filteredClients.length === 0 && (
        <div className="py-12 text-center text-warmGray">Nessun cliente trovato</div>
      )}
    </div>
  );
};

export default OwnerClientsPage;
