# Piano di rifacimento unificato — New Beauty Center Barby

Questo documento è il contratto di coordinamento per il rifacimento del progetto: il sito vetrina `starva-sito-web` diventa la codebase unica che contiene anche l'applicazione di prenotazione/gestionale attualmente in `starva-app`.

## Decisione architetturale

- **Un solo progetto Vite + React 19 + TypeScript** dentro `starva-sito-web`.
- Il sito resta statico su GitHub Pages; l'app è una SPA interna con route dedicate.
- **Data layer Fase 1:** adapter `localStorage` versionato (`starva_state_v2`) con migrazione da `barby_app_state`. **Fase 2:** Supabase dietro la stessa interfaccia, con RLS reali. Non attivare Supabase con policy `USING (true)`.
- **Nessun segreto committato:** niente password admin hardcoded, niente `.env`, niente chiavi Supabase/Stripe nel repo.

## Route target

- `/` — landing vetrina (Hero, Chi Siamo, Servizi/Listino, Recensioni, Contatti/Footer)
- `/prenota` — flusso prenotazione cliente
- `/promozioni` — pacchetti/promozioni con CTA verso `/prenota`
- `/area-cliente` — profilo cliente/storico/punti fedeltà
- `/login` — accesso area gestionale
- `/gestionale`, `/gestionale/clienti`, `/gestionale/calendario`, `/gestionale/dipendenti` — area owner protetta da guard client-side dichiaratamente non sicura finché non arriva Supabase Auth
- `*` — 404 brandizzata

## Vincoli obbligatori

1. **Sicurezza**
   - Rimuovere la visualizzazione della password dal login e qualsiasi riferimento funzionale a `barby2026`.
   - L'accesso owner locale può usare solo `VITE_OWNER_ACCESS_CODE` come codice configurabile; se assente, mostrare stato non configurato. Documentare che non è auth reale.
   - Non raccogliere dati carta: eliminare il mock Stripe con form carta; lo step pagamento diventa conferma "paga in sede" con TODO Stripe/Edge Function.

2. **Routing e GitHub Pages**
   - `BrowserRouter` con `basename={import.meta.env.BASE_URL}`.
   - Asset pubblici referenziati con helper che usa `import.meta.env.BASE_URL` oppure path relativi senza slash iniziale.
   - Aggiungere fallback `public/404.html` per SPA su GitHub Pages.
   - Mantenere una sola strategia base: workflow con `--base=/starva-sito-web/` finché il repo resta questo.

3. **Performance/UX**
   - Lenis + GSAP solo nella route `/`; distruggere istanze uscendo dalla landing.
   - Rimuovere sezioni morte `AlbumCube` e `ParallaxGallery` e le dipendenze 3D (`three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`) se non vengono riattivate.
   - Non applicare smooth scroll a form/calendari dell'app.
   - `prefers-reduced-motion` rispettato dove già possibile.

4. **Brand**
   - Una sola palette/tema: crema `#faf8f5`, oro `#d4af37`, blush, grafite; Playfair Display per display, sans per UI.
   - Il booking deve sembrare continuazione del sito, non prodotto separato.

5. **Pulizia**
   - Eliminare codice morto portato dall'app (`AdminDashboard.tsx`, `CalendarView.tsx`, `pages/Home.tsx`, `App.css`).
   - Non copiare `node_modules` o `dist`.
   - Non committare `.env`; assicurarsi che `.gitignore` copra `.env*`.

## Migrazione dati/app

- Portare da `starva-app` solo: tipi, logica slot/statistiche/CSV, BookingFlow, ClientProfile, Promotions, Owner pages, Navbar/Avatar/Login (adattati), seed dati.
- Riusare `src/components/ui` del sito; non duplicare il set shadcn.
- Chiave storage nuova: `starva_state_v2`; migrare da `barby_app_state` se presente e valida, altrimenti seed.
- Lo stato `activeTab` e `isAdminLoggedIn` escono dallo stato persistito: diventano router + sessione auth locale.

## Validazione prima del commit

- `npm install`
- `npm run lint`
- `npm run build`
- `npm run preview` e smoke test manuale delle route principali con base GitHub Pages.
- `git status` pulito da file non voluti; nessun `.env`; `grep -R "barby2026" src public docs` deve non trovare riferimenti funzionali.

## Fasi successive (non in questo commit, salvo tempo)

- Supabase Auth + DB con RLS restrittive.
- Email di conferma/promemoria.
- Foto reali del salone e sostituzione asset Treatwell.
- Dominio custom e SEO schema.org LocalBusiness.
