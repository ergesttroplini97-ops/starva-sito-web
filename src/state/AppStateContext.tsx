// ============================================
// APP STATE PROVIDER - Data layer Fase 1 (localStorage)
// ============================================
// Stato applicativo centralizzato persistito in localStorage con chiave
// versionata `starva_state_v2`.
// - Migrazione best-effort dalla chiave legacy `barby_app_state` (scartando i
//   campi UI come activeTab / isAdminLoggedIn, ora gestiti da router/sessione).
// - Se non c'e' nulla di valido, seed dai dati iniziali (src/lib/data.ts).
//
// FASE 2: Supabase dietro questa stessa interfaccia (Context + azioni),
// con RLS restrittive. Non attivare Supabase con policy USING (true).
// ============================================

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { AppState, Booking, Client } from '@/types';
import { INITIAL_SALON, INITIAL_CLIENTS, INITIAL_BOOKINGS, INITIAL_SCHEDULES } from '@/lib/data';
import { generateBookingId, generateClientId } from '@/lib/booking';

const STORAGE_KEY = 'starva_state_v2';
const LEGACY_STORAGE_KEY = 'barby_app_state';

const buildSeedState = (): AppState => ({
  salon: INITIAL_SALON,
  clients: INITIAL_CLIENTS,
  bookings: INITIAL_BOOKINGS,
  operatorSchedules: INITIAL_SCHEDULES
});

/** Validazione minima della forma dello stato persistito. */
const isValidState = (value: unknown): value is AppState => {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    !!v.salon && typeof v.salon === 'object' &&
    Array.isArray(v.clients) &&
    Array.isArray(v.bookings) &&
    !!v.operatorSchedules && typeof v.operatorSchedules === 'object'
  );
};

const readState = (key: string): AppState | null => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidState(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const getInitialState = (): AppState => {
  // 1. Stato corrente
  const current = readState(STORAGE_KEY);
  if (current) return current;

  // 2. Migrazione best-effort dalla chiave legacy dell'app standalone
  const legacy = readState(LEGACY_STORAGE_KEY);
  if (legacy) {
    const migrated: AppState = {
      salon: legacy.salon,
      clients: legacy.clients,
      bookings: legacy.bookings,
      operatorSchedules: legacy.operatorSchedules
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    } catch {
      // storage pieno/non disponibile: si riparte comunque
    }
    return migrated;
  }

  // 3. Primo avvio: seed
  const seed = buildSeedState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  } catch {
    // ignore
  }
  return seed;
};

export interface AppStateContextValue {
  state: AppState;
  addBooking: (bookingData: Omit<Booking, 'id' | 'createdAt'>) => Booking;
  addClient: (clientData: Omit<Client, 'id' | 'loyaltyPoints' | 'totalSpent' | 'lastVisit' | 'visitCount' | 'feedback'>) => Client;
  updateBookingStatus: (bookingId: string, status: Booking['status']) => void;
  deleteBooking: (bookingId: string) => void;
  updateClient: (clientId: string, updates: Partial<Client>) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AppState>(getInitialState);

  // Persisti su localStorage a ogni cambiamento
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage non disponibile: lo stato resta solo in memoria
    }
  }, [state]);

  const addBooking = useCallback((bookingData: Omit<Booking, 'id' | 'createdAt'>): Booking => {
    const newBooking: Booking = {
      ...bookingData,
      id: generateBookingId(),
      createdAt: new Date().toISOString()
    };

    setState(prev => {
      // Aggiorna statistiche cliente
      const updatedClients = prev.clients.map(c => {
        if (c.id === bookingData.clientId) {
          return {
            ...c,
            lastVisit: bookingData.date,
            visitCount: c.visitCount + 1,
            totalSpent: c.totalSpent + bookingData.totalPrice,
            loyaltyPoints: c.loyaltyPoints + Math.floor(bookingData.totalPrice / 10)
          };
        }
        return c;
      });

      return {
        ...prev,
        bookings: [...prev.bookings, newBooking],
        clients: updatedClients
      };
    });

    return newBooking;
  }, []);

  const addClient = useCallback((clientData: Omit<Client, 'id' | 'loyaltyPoints' | 'totalSpent' | 'lastVisit' | 'visitCount' | 'feedback'>): Client => {
    const newClient: Client = {
      ...clientData,
      id: generateClientId(),
      loyaltyPoints: 0,
      totalSpent: 0,
      lastVisit: '',
      visitCount: 0,
      feedback: []
    };

    setState(prev => ({
      ...prev,
      clients: [...prev.clients, newClient]
    }));

    return newClient;
  }, []);

  const updateBookingStatus = useCallback((bookingId: string, status: Booking['status']) => {
    setState(prev => ({
      ...prev,
      bookings: prev.bookings.map(b => b.id === bookingId ? { ...b, status } : b)
    }));
  }, []);

  const deleteBooking = useCallback((bookingId: string) => {
    setState(prev => ({
      ...prev,
      bookings: prev.bookings.filter(b => b.id !== bookingId)
    }));
  }, []);

  const updateClient = useCallback((clientId: string, updates: Partial<Client>) => {
    setState(prev => ({
      ...prev,
      clients: prev.clients.map(c => c.id === clientId ? { ...c, ...updates } : c)
    }));
  }, []);

  return (
    <AppStateContext.Provider value={{ state, addBooking, addClient, updateBookingStatus, deleteBooking, updateClient }}>
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = (): AppStateContextValue => {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState deve essere usato dentro <AppStateProvider>');
  }
  return ctx;
};
