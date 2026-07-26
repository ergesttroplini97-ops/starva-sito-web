// ============================================
// LOGIN PAGE - /login (accesso area gestionale)
// Gate client-side con VITE_OWNER_ACCESS_CODE.
// NON e' autenticazione reale: vedi src/lib/ownerAuth.ts.
// ============================================

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { AlertTriangle, Lock } from 'lucide-react';
import {
  getOwnerAccessCode,
  isOwnerGateConfigured,
  startOwnerSession,
} from '@/lib/ownerAuth';

const LoginPage: React.FC = () => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const configured = isOwnerGateConfigured();

  const from = (location.state as { from?: string } | null)?.from ?? '/gestionale';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) return;
    if (code === getOwnerAccessCode()) {
      startOwnerSession();
      navigate(from, { replace: true });
    } else {
      setError('Codice non valido');
    }
  };

  const handleDemoAccess = () => {
    startOwnerSession();
    navigate(from, { replace: true });
  };

  return (
    <div className="relative mx-auto max-w-md px-5 pt-16">
      {/* Alone blush radiale (unico vezzo, statico) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blush blur-3xl"
      />

      <div className="card-elegant p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-goldTint text-goldDeep">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="font-display text-3xl text-charcoal">Area riservata</h1>
          <p className="mt-1 text-sm text-warmGray">
            Inserisci il codice di accesso per entrare nel gestionale.
          </p>
        </div>

        {!configured ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-warn/30 bg-warn/10 p-4">
              <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-warn" />
              <div>
                <p className="text-sm font-medium text-charcoal">Modalità demo attiva</p>
                <p className="mt-1 text-xs text-warmGray">
                  Nessun codice configurato: puoi entrare nel gestionale con dati dimostrativi.
                  Per un accesso reale imposta <code className="font-mono">VITE_OWNER_ACCESS_CODE</code>
                  in <code className="font-mono">.env.local</code> o collega Supabase Auth in Fase 2.
                </p>
              </div>
            </div>
            <button type="button" onClick={handleDemoAccess} className="btn-primary w-full">
              Entra in modalità demo
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="owner-code" className="mb-1 block text-sm font-medium text-charcoal">
                Codice di accesso
              </label>
              <input
                id="owner-code"
                type="password"
                autoComplete="off"
                value={code}
                onChange={e => {
                  setCode(e.target.value);
                  setError('');
                }}
                className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  error ? 'border-danger' : 'border-charcoal/15'
                }`}
                aria-describedby={error ? 'owner-code-error' : undefined}
                autoFocus
              />
              {error && (
                <p id="owner-code-error" className="mt-1 text-xs text-danger">
                  {error}
                </p>
              )}
            </div>
            <button type="submit" className="btn-primary w-full">
              Accedi
            </button>
          </form>
        )}

        <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-warmGray">
          Accesso locale dimostrativo — non è autenticazione reale
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
