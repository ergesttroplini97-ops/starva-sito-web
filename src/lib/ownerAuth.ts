// ============================================
// OWNER ACCESS GATE - TEMPORANEO, lato client
// ============================================
// ATTENZIONE: questo NON e' un sistema di autenticazione reale.
// E' un semplice gate client-side: il codice di accesso e' configurabile solo
// tramite la variabile d'ambiente VITE_OWNER_ACCESS_CODE (file .env locale,
// mai committato) e la sessione vive in sessionStorage del browser.
// Chiunque puo' aggirarlo ispezionando il bundle: serve solo a non esporre
// accidentalmente l'area gestionale.
//
// FASE 2: sostituire con Supabase Auth (email/password o magic link) + RLS
// sul database. Vedi README.md e docs/UNIFIED_REBUILD_PLAN.md.
// ============================================

const SESSION_KEY = 'starva_owner_session';

/** Codice di accesso owner configurato a build-time; stringa vuota se assente. */
export const getOwnerAccessCode = (): string => {
  return (import.meta.env.VITE_OWNER_ACCESS_CODE as string | undefined) ?? '';
};

/** True se il gate e' configurato (codice presente). */
export const isOwnerGateConfigured = (): boolean => getOwnerAccessCode().length > 0;

export const isOwnerSessionActive = (): boolean => {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
};

export const startOwnerSession = (): void => {
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // storage non disponibile: la sessione semplicemente non persiste
  }
};

export const endOwnerSession = (): void => {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
};
