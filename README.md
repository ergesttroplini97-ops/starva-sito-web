# New Beauty Center Barby — Sito + App di prenotazione

SPA unica React 19 + Vite 7 + TypeScript che unisce il sito vetrina e l'app di
prenotazione/gestionale del salone **New Beauty Center Barby** (Busto Arsizio).
Deploy statico su **GitHub Pages**.

## Avvio

```bash
npm install
npm run dev        # sviluppo locale (http://localhost:5173)
npm run lint       # lint ESLint
npm run build      # type-check + build produzione
npm run preview    # anteprima build
```

Per la build GitHub Pages (vedi `.github/workflows/deploy.yml`):

```bash
npm run build -- --base=/starva-sito-web/
```

### Codice accesso gestionale (opzionale, solo dev)

L'accesso a `/gestionale` richiede un codice configurabile via env:

```bash
cp .env.example .env.local
# imposta VITE_OWNER_ACCESS_CODE=<il-tuo-codice> e riavvia il dev server
```

Se la variabile non è impostata, la pagina `/login` abilita la **modalità demo**
con dati finti in `localStorage`. `.env.local` non va mai committato (già in
`.gitignore`).

## Route

| Route | Contenuto |
|---|---|
| `/` | Landing vetrina (hero, listino, team, galleria, recensioni, contatti) |
| `/prenota` | Flusso prenotazione in 6 passi (deep-link `?servizio=<id>`, `?pacchetto=<id>`) |
| `/promozioni` | Pacchetti e offerte con CTA verso `/prenota` |
| `/area-cliente` | Profilo cliente, punti fedeltà, storico appuntamenti |
| `/login` | Accesso area riservata |
| `/gestionale` | Dashboard owner (KPI + grafico settimanale) |
| `/gestionale/clienti` | CRM clienti con storico |
| `/gestionale/calendario` | Calendario settimanale con gestione prenotazioni |
| `/gestionale/dipendenti` | Operatori e orari settimanali |
| `*` | 404 brandizzata |

## Limiti noti (v1)

- **Autenticazione**: l'area `/gestionale` usa un *gate client-side*
  (`VITE_OWNER_ACCESS_CODE` + sessionStorage) oppure, se il codice non è
  configurato, la **modalità demo** con dati finti. **Non è autenticazione reale**:
  serve solo per sviluppo/dimostrazione. Nessuna password è committata nel repo.
- **Pagamenti**: nessun dato carta viene raccolto. Il flusso si chiude con la
  conferma "paghi in sede". TODO (Fase 2): acconti online con Stripe
  PaymentIntent creato da una Supabase Edge Function (mai dati carta nel client).
- **Dati**: persistenza in `localStorage` (chiave versionata `starva_state_v2`,
  con migrazione best-effort dalla chiave legacy `barby_app_state`). I dati
  vivono solo nel browser dell'utente.
- **Contenuti TODO**: indirizzo esatto (via/civico), telefono, WhatsApp ed
  email del salone sono placeholder da confermare con il titolare
  (`src/lib/data.ts`, `src/config.ts`); le foto in `public/images/` sono crop
  temporanei in attesa di foto reali; manca la mappa (placeholder) e la pagina
  privacy.

## Roadmap Supabase (Fase 2)

1. **Supabase Auth** (email/magic link) al posto del gate client-side, con
   route guard reale.
2. **Database** dietro la stessa interfaccia di `AppStateContext` (Context +
   azioni), con **RLS restrittive** (mai policy `USING (true)`).
3. **Pagamenti**: Stripe PaymentIntent via Edge Function + webhook di conferma.
4. Email di conferma/promemoria prenotazione.
5. Foto reali del salone, mappa OpenStreetMap, dominio custom e SEO
   schema.org LocalBusiness.

## Stack

React 19 · Vite 7 · TypeScript · Tailwind CSS 3.4 · shadcn/ui (Radix) ·
react-router 7 · GSAP + Lenis (solo route `/`) · recharts · sonner.

Design system e vincoli: `docs/DESIGN_PLAN.md`, `docs/UNIFIED_REBUILD_PLAN.md`.
