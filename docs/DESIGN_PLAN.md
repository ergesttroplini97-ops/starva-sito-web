# DESIGN PLAN — New Beauty Center Barby (SPA unificata)
> Piano design v1 — redatto dal Design Director. Nessun codice qui: solo decisioni,
> token, layout, asset e criteri di accettazione. Implementazione a carico del dev.
> Riferimenti: `docs/UNIFIED_REBUILD_PLAN.md`, `src/config.ts`, `src/index.css`,
> `src/layouts/*`, `src/features/booking/BookingFlow.tsx`, asset in `public/`.

---

## 0. Stato di fatto rilevato (fatti, non opinioni)

- **Stack**: Vite 7 + React 19 + TS, Tailwind 3.4, shadcn/ui completo in `src/components/ui`,
  GSAP + Lenis, react-router 7, recharts, react-day-picker, sonner. Ottimo: non serve aggiungere nulla.
- **Doppia identità visiva oggi**: landing su `#faf8f5`/`#d4af37`, app (`AppLayout`, `AppNavbar`)
  su `#f9f5f0`/`#c19a6b`/`#ede0d0`. **Due prodotti diversi**: va unificato tutto su un solo token set (§2).
- **Hero attuale**: CTA primaria punta a `treatwell.it` (link esterno). Decisione design: la CTA
  primaria deve puntare a `/prenota` — il booking interno è il prodotto, Treatwell resta solo fonte recensioni.
- **Asset reali in `public/`**: 1 PNG + 4 JPEG, tutti screenshot della galleria Treatwell
  (~1360×475, ratio 2.86:1), ognuno contenente **due foto affiancate** (~680×475, ratio ~1.43:1)
  con frecce carosello `<`/`>` ai bordi esterni e badge blu/oro "Top Rated 2025" in alto a destra.
  Due file (`..._23550_...` e `..._235658_...`) sono **identici**: se ne usa uno solo.
- **Discrepanza dati**: il seed (`src/lib/data.ts`) indica "Via Giuseppe Di Vittorio 15, Peschiera
  Borromeo (MI)", mentre il progetto è a **Busto Arsizio**. Da correggere nel seed e in tutti i testi.
- `main.tsx` non monta ancora il router (renderizza `App` diretto): fuori scope design, ma i layout
  qui descritti assumono le route del piano tecnico.

---

## 1. Concept creativo

**"Atelier di quartiere"** — un centro estetico + barber premium *accessibile*: il calore di una
bottega italiana curata, non il lusso freddo da spa di lusso. A Busto Arsizio il cliente target
(25–55, residenti e pendolari) vuole sentirsi "coccolato ma a casa".

Traduzione visiva:
- **Editoriale, non template**: grandi titoli serif (Playfair Display) con parole in *corsivo*,
  micro-etichette in maiuscoletto spaziato (mono o sans tracked), regole d'oro sottili,
  griglia asimmetrica con molto bianco caldo.
- **Fotografia vera al centro**: le foto del salone (lettini bianchi, ingresso con colonne e palme,
  zona barber grigia) sono già coerenti con la palette crema/grafite. Il design le incornicia come
  stampe: radius morbidi, margini generosi, didascalie in mono.
- **Oro come accento, mai come piaga**: l'oro vive su linee, icone, dettagli e titoli grandi;
  il testo piccolo oro su chiaro fallisce il contrasto → variant scuro (§2).
- **Tono di voce**: italiano, caldo, diretto. Claim suggerito hero:
  *"Il tuo momento di bellezza, nel cuore di Busto Arsizio."*

Riferimenti d'atmosfera (non copiare): editorial beauty sites tipo Aesop per il ritmo tipografico,
Treatwell per la chiarezza del listino, siti di boutique hotel per il rapporto testo/foto.

---

## 2. Design system unico (sito + app)

### 2.1 Palette — un solo set, niente fork sito/app

| Token | Valore | Uso |
|---|---|---|
| `cream` | `#FAF8F5` | sfondo pagina globale (sito e app) |
| `cream-deep` | `#F4EFE9` | sfondo sezioni alternate, app shell |
| `blush` | `#F6E9E4` | sezione servizi, card promo, badge soft |
| `charcoal` | `#232323` | testo primario, footer |
| `warm-gray` | `#6E6660` | testo secondario, didascalie |
| `gold` | `#D4AF37` | accenti: linee, icone, CTA, titoli display |
| `gold-deep` | `#9A7B1E` | **testo piccolo** dorato su chiaro (contrasto AA) |
| `gold-tint` | `#F4E8C3` | hover su CTA secondaria, chip attive |
| `ink` | `#1A1A1A` | headline su foto, overlay |
| `white` | `#FFFFFF` | card, superfici elevate |
| `success/warn/danger` | `#2F7D5B` / `#B7791F` / `#B23A3A` | solo stati app (slot, conferme, errori) |

Deprecati: `#c19a6b`, `#ede0d0`, `#f9f5f0`, `#fef8f3`, `#f8e8e8` (sostituire con i token sopra).
Le variabili `--soft-gold`, `--blush-pink` ecc. in `index.css` vanno mappate sui nuovi token
(eliminare le classi `.text-gold`, `.bg-blush`, `.tour-bg` hardcoded a favore delle utility Tailwind).

### 2.2 Tipografia

- **Display**: Playfair Display — 600 per titoli, *italic* per parole d'enfasi. Classi: `font-display`.
- **UI/body**: Inter — 400/500/600. (Già caricata via font stack; assicurare il `<link>` Google Fonts
  con pesi 400;500;600;700 in `index.html`, oggi manca l'import esplicito di Inter.)
- **Micro-label**: JetBrains Mono 500 maiuscolo `tracking-[0.25em] text-[11px]` — solo etichette
  di sezione ("I SERVIZI", "IL TEAM", didascalie foto). Mai per testo lungo.

Scala (mobile → desktop, Tailwind):
- Eyebrow/label: `text-[11px] md:text-xs uppercase tracking-[0.25em] font-mono-custom text-gold-deep`
- H1 hero: `font-display text-[13vw] md:text-7xl lg:text-8xl leading-[0.95]`
- H2 sezione: `font-display text-4xl md:text-5xl lg:text-6xl`
- H3 card: `font-display text-2xl`
- Body: `text-base md:text-lg text-warm-gray leading-relaxed`
- Prezzo/listino: `font-display text-xl text-charcoal`

### 2.3 Spaziature, radius, ombre

- **Container**: `max-w-6xl mx-auto px-5 md:px-8` (niente 7xl: tiene le righe di testo leggibili).
- **Ritmo sezioni landing**: `py-20 md:py-28 lg:py-32`; spazio interno card `p-6 md:p-8`.
- **Griglia base**: multipli di 4 (Tailwind default); gap card `gap-6 md:gap-8`.
- **Radius**: `rounded-xl` (12) controlli piccoli · `rounded-2xl` (16) card · `rounded-[28px]`
  hero/photo feature · `rounded-full` CTA e chip. Eliminare i radius misti attuali (`rounded-lg` app).
- **Ombre** (calde, mai nere pure):
  - `shadow-card`: `0 2px 12px rgba(35,35,35,.06), 0 8px 32px rgba(35,35,35,.06)`
  - `shadow-lift` (hover): `0 4px 16px rgba(35,35,35,.08), 0 16px 48px rgba(35,35,35,.10)`
  - `shadow-gold` (CTA primaria): `0 6px 24px rgba(212,175,55,.35)`
- **Linee oro**: `.gold-line` esiste già — tenerla, spessore 1px (non 2) oppure `h-px`.

### 2.4 Componenti e stati

**Bottoni** (3 varianti, pill):
- Primario: `bg-gold text-white rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-wider shadow-gold`
  hover → `bg-[#C4A030] -translate-y-0.5 shadow-lift`, active `translate-y-0`, transizione 200ms.
- Secondario: `border border-gold/60 text-gold-deep bg-transparent` hover → `bg-gold-tint`.
- Ghost (app): `text-charcoal hover:bg-cream-deep`.
- **Focus**: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream` ovunque.
- Disabled: `opacity-50 cursor-not-allowed`, niente hover.

**Card**: `bg-white rounded-2xl shadow-card border border-charcoal/5`; hover nelle card cliccabili:
`hover:shadow-lift hover:-translate-y-1 transition-all duration-300`.

**Chip/categoria** (booking e listino): `rounded-full border px-4 py-2 text-sm`;
attiva `bg-charcoal text-cream border-charcoal`; inattiva `border-charcoal/15 text-warm-gray hover:border-gold`.

**Input** (app): `rounded-xl border-charcoal/15 bg-white px-4 py-3`, focus ring gold, errore
`border-danger + text-danger text-xs mt-1`.

**Badge rating**: pill `bg-white/90 backdrop-blur border border-gold/30` con stella Lucide gold +
testo `text-charcoal` (es. "4,9 · 543 recensioni").

**Stati app**: slot libero = card bianca bordo gold/40; slot occupato = `bg-cream-deep text-warm-gray line-through`;
conferma = icona `success`; toast via sonner già presente.

**Dark/light**: **solo light per la v1**. Il brand è luce diurna/calda; `next-themes` resta installato
ma non attivato. Dark mode rimandata a Fase 2 con token dedicati (non improvvisare inversioni).

---

## 3. Pagina `/` (landing)

Ordine sezioni e uso **specifico** degli asset (crop in §7.2 — i nomi `foto-XX` si riferiscono
alle immagini ritagliate finali in `public/images/`).

### 3.1 Header (nuovo componente `SiteHeader`, sostituisce la nav-pill nel Hero)
- Sticky, `bg-cream/80 backdrop-blur border-b border-charcoal/5`, altezza 72px.
- SX: marchio — monogramma `B` in cerchio gold (`w-10 h-10 rounded-full bg-gold text-white font-display`)
  + "New Beauty Center" / "Barby · Busto Arsizio" su due righe.
- Centro (≥md): link ancora — Servizi, Il Team, Il Salone, Recensioni, Contatti.
- DX: CTA **"Prenota ora"** (primaria gold) → route interna `/prenota`. Mai più link Treatwell come CTA.
- Mobile: hamburger → sheet shadcn (`ui/sheet`) da destra con gli stessi link + CTA.
- Su scroll >40px: l'header si compatta (h-14) con ombra `shadow-card`. Animazione CSS, non GSAP.

### 3.2 Hero — *editorial split* (niente full-bleed)
Motivo tecnico: le foto disponibili sono ~625px di altezza utile per metà; un hero full-bleed 1080p
le sfonderebbe. Meglio composizione editoriale.

- Layout desktop: griglia `lg:grid-cols-12`, col 1–7 testo, col 8–12 composizione foto.
- Testo: eyebrow `ESTETICA · CAPELLI · BARBER — BUSTO ARSIZIO`; H1 con parola in corsivo gold:
  *"Il tuo momento di* ***bellezza***, *nel cuore di Busto Arsizio."*; sottotitolo body warm-gray
  (2 righe max); riga CTA: primaria "Prenota ora" + secondaria "Scopri i servizi".
- Sotto le CTA: badge rating (§2.4) — *è qui che vive il "Top Rated"*, come testo nostro, non badge Treatwell.
- Foto: due `PhotoCard` sovrapposte — `foto-ingresso` grande (`rounded-[28px]`, ratio 4:5 via `object-cover`)
  e `foto-estetica-1` più piccola ruotata `-3deg` in basso a sinistra con `shadow-lift` e bordo
  `border-4 border-cream`. Effetto "polaroid curata", sobrio.
- Mobile: testo sopra, foto grande sotto full-width, foto piccola nascosta.
- Orari rapidi in basso a dx in mono: "MAR–VEN 9:00–19:30 · SAB 9:00–18:00".

### 3.3 Servizi / Listino (id `servizi`, bg `blush`)
- Header sezione: eyebrow "IL LISTINO" + H2 *"Trattamenti e servizi"* + nota "Paga in sede · prenota in 1 minuto".
- Tabs categoria (chip §2.4): Capelli, Barba, Viso, Unghie, Corpo, Depilazione — dati dal seed reale.
- Lista stile **menu elegante**: ogni riga `ServiceRow`: nome `font-display text-xl` —
  linea puntinata flex-1 `border-b border-dotted border-charcoal/20` — durata in mono (`45'`) —
  prezzo `font-display text-xl` (`€ 22`). Hover riga: `bg-white/60 rounded-xl` + freccina gold che appare.
- CTA per riga: click → `/prenota?servizio=<id>` (deep-link al flow con preselezione).
- Footer sezione: card promo orizzontale (bg white, bordo gold/30) con i 2 pacchetti del seed
  ("Taglio + piega −€3" ecc.) → link a `/promozioni`.
- **Nessuna foto qui**: il listino deve essere veloce da scansionare.

### 3.4 Il Team (id `team`, bg cream)
- H2 *"Le mani che ti coccolano"*. Griglia `grid-cols-2 md:grid-cols-3 lg:grid-cols-4` di card operatore
  (7 dal seed): `Avatar` (componente esistente) con iniziali su sfondo gold-tint, nome, specialità
  come micro-chip, rating stella. Hover: lift card.
- CTA sottile: "Scegli il tuo operatore in fase di prenotazione →" verso `/prenota`.

### 3.5 Il Salone / Esperienza (id `salone`, bg cream-deep) — **galleria foto**
- H2 *"Dentro il nostro atelier"*.
- Desktop: **griglia editoriale asimmetrica** (non carosello): 6 crop in `grid-cols-12` —
  `foto-barber-1` col 1–7 (grande), `foto-estetica-2` col 8–12; riga 2: `foto-estetica-3` col 1–4,
  `foto-corridoio` col 5–8, `foto-barber-2` col 9–12. Tutte `rounded-2xl object-cover aspect-[4/3]`
  (una `aspect-[16/10]` la grande) con didascalia mono sotto ("La zona barber", "La cabina estetica"…).
- Hover foto: zoom `scale-[1.03]` interno con overflow hidden (`.image-hover-scale` esiste già).
- Mobile: scroll orizzontale snap (`snap-x snap-mandatory`, card 80% width) — niente GSAP.
- CTA finale: "Vieni a trovarci" → anchor contatti.

### 3.6 Recensioni (id `recensioni`, bg blush)
- Sinistra: **card aggregato** — "4,9" in `font-display text-8xl` + 5 stelle gold + "543 recensioni su Treatwell"
  + link discreto "Leggile tutte su Treatwell ↗" (esterno, secondario, non CTA).
- Destra: 3–4 `ReviewCard` (citazioni reali dal seed/clienti, o placeholder segnati TODO):
  virgoletta serif gold, testo italic, nome + servizio in mono. Desktop: 2×2; mobile: stack.
- Niente slider automatici.

### 3.7 Contatti (id `contatti`, bg cream) + Footer
- Split 2 colonne: SX mappa (placeholder `rounded-2xl` con pin gold + indirizzo, o embed OSM leggero
  in Fase 2), tabella orari settimanale (mono, riga "oggi" evidenziata gold-tint); DX card contatti:
  telefono (tel:), WhatsApp (CTA secondaria), Instagram. Indirizzo corretto **Busto Arsizio** (fix seed).
- Footer `bg-charcoal text-cream/80`: marchio, claim, 3 colonne link (Naviga: ancore; Prenota: `/prenota`,
  `/promozioni`, `/area-cliente`; Legale: privacy — placeholder), riga orari, bottom bar con
  © + "Prenotazioni online by New Beauty Center". Icone social Lucide. Niente newsletter finta.
- Mini-gallery footer (thumbnails) **rimossa**: ridondante con §3.5.

### 3.8 404 brandizzata
- Centrata: "404" in Playfair 8xl gold, messaggio caldo, CTA "Torna alla home" + "Prenota ora".

---

## 4. Route app — stesso prodotto, modalità "strumento"

Principi: stessi token/font/radius della landing; densità maggiore; **zero** GSAP/Lenis;
animazioni solo CSS ≤200ms; superfici bianche su `cream-deep`; header app = stesso `SiteHeader`
in variante compatta (o `AppNavbar` restilizzata: stesso marchio, link Prenota/Promozioni/Area Cliente
con stato attivo `text-gold-deep border-b-2 border-gold`, voce Gestionale discreta a destra).
Contenuto pagina: `max-w-5xl mx-auto px-5 pt-10`.

### 4.1 `/prenota` — il fiore all'occhiello
- Stepper orizzontale in alto (componente nuovo `BookingStepper`): 6 cerchi numerati
  (Servizio · Operatore · Data · Dati · Riepilogo · Conferma), completato = gold pieno + check,
  corrente = bordo gold + anello, futuro = charcoal/15. Mobile: "Passo 2 di 6" + progress bar sottile gold.
- Corpo in `card` bianca `max-w-3xl mx-auto` (esistente `card-elegant` da migrare a token).
- Step 1 Servizio: chip categoria sopra, lista servizi come `ServiceRow` cliccabili con radio state;
  deep-link `?servizio=` preseleziona categoria+servizio.
- Step 2 Operatore: card orizzontali con `Avatar`, nome, rating, chip specialità; opzione
  "Nessuna preferenza" sempre prima.
- Step 3 Data/ora: `react-day-picker` (`ui/calendar`) restilizzato su token (giorno selezionato =
  `bg-gold text-white rounded-full`, oggi = bordo gold); sotto, griglia slot `grid-cols-4` pill
  (stati §2.4). Giorni chiusi (lun/dom) disabilitati con tooltip "Chiuso".
- Step 4 Dati: form `react-hook-form`+zod (già in deps): nome, telefono, email (opt), note.
  Label sopra, hint in warm-gray, errori danger.
- Step 5 Riepilogo: card `bg-blush` con righe servizio/operatore/data/ora + separatore `gold-line`
  + totale `font-display text-3xl`. Box "Pagherai in sede" con icona info (niente form carta, come da piano).
- Step 6 Conferma: check gold animato (CSS keyframe scale-in, una sola volta), numero prenotazione
  in mono, CTA "Vai all'area cliente" + "Torna alla home". Toast sonner di conferma.
- Navigazione step: "Indietro" ghost SX, "Continua" primaria DX, sempre visibili in fondo card
  (sticky su mobile).

### 4.2 `/promozioni`
- Header pagina (pattern comune): eyebrow + H1 `font-display text-4xl` + sottotitolo.
- Griglia `md:grid-cols-2` di card pacchetto `bg-blush border border-gold/20 rounded-2xl p-8`:
  badge "Risparmi €3" gold-tint/gold-deep, nome `font-display text-2xl`, servizi inclusi con check gold,
  prezzo barrato → prezzo finale grande, CTA "Prenota questo pacchetto" → `/prenota?pacchetto=<id>`.
- Stato vuoto elegante (componente `ui/empty` esiste) se nessuna promo attiva.

### 4.3 `/area-cliente`
- Header profilo: `Avatar` grande + nome + "Cliente dal …" + chip punti fedeltà.
- 3 KPI card (`StatCard`): Punti fedeltà (con progress bar gold verso soglia premio), Visite, Totale speso.
- Storico appuntamenti: tabella desktop (`ui/table`) / card-list mobile; riga: data mono, servizio,
  operatore, prezzo, badge stato (completato=success, prossimo=gold, cancellato=warm-gray).
- Prossimo appuntamento in evidenza sopra (card `bg-blush` con data grande in display).
- Feedback: stelline Lucide per lasciare rating sull'ultima visita.

### 4.4 `/login`
- Card centrata `max-w-md` su sfondo cream con alone blush radiale (unico vezzo, statico).
- Marchio, H1 "Area riservata", input codice accesso (`type=password`, autocomplete off), CTA primaria full-width.
- Stato "non configurato" (manca `VITE_OWNER_ACCESS_CODE`): alert `ui/alert` warn con testo tecnico.
- Nota in mono sotto: "Accesso locale dimostrativo — non è autenticazione reale." (da piano tecnico).

### 4.5 `/gestionale` (+ `/clienti`, `/calendario`, `/dipendenti`)
- Layout `OwnerLayout`: **sidebar** `ui/sidebar` (già installata) su desktop — bg white, voci con
  icone Lucide (Dashboard, Clienti, Calendario, Dipendenti), attiva `bg-gold-tint text-gold-deep`;
  su mobile la sidebar collassa in tabs orizzontali sotto l'header. Contenuto `max-w-6xl`.
- Dashboard: 4 `StatCard` (appuntamenti oggi, incasso settimana, clienti totali, occupazione %);
  grafico recharts (già dep) linea settimanale — colori: linea gold, griglia charcoal/8, font Inter.
- Clienti: `ui/table` con ricerca (`ui/command` o input), colonne nome/telefono/visite/punti/ultima visita;
  riga cliccabile → drawer (`ui/drawer`) dettaglio cliente con storico e note.
- Calendario: vista settimanale/giornaliera con slot colorati per operatore (palette assegnata:
  gold, blush-deep `#D8AFA0`, sage `#9DB5A0`, slate — max 4 colori, legenda in alto).
- Dipendenti: card operatore + tabella orari per giorno, edit in dialog.
- Densità: righe tabella `h-12`, niente ombre forti, tutto piatto e veloce. È uno strumento, non una vetrina.

---

## 5. Motion design (moderno ma sobrio)

**Solo route `/` (SiteLayout, già fa cleanup degli ScrollTrigger — mantenere).**

- Hero: entrata a cascata una tantum — eyebrow → H1 per righe (translate 24px + fade, stagger 90ms,
  `power3.out`, durata .7s) → CTA → foto (fade+scale da 1.04). Totale < 1.6s. **Rimuovere il decode/
  scramble effect** (rumore da template cyberpunk, fuori brand).
- Sezioni: fade-up `y:32` una tantum a `top 80%` (pattern già in `AboutSection`: riusarlo), stagger
  80ms su card/liste. `once: true` sempre.
- Galleria §3.5: parallax leggero `scrub` solo sulle due foto grandi (±30px max). Niente pinned
  horizontal scroll, niente marquee infinito, niente vinyl spin, niente glitch/pulse dots dell'hero attuale.
- Header compatto on-scroll: CSS transition, non GSAP.
- Lenis: mantenere solo in `/`; `prefers-reduced-motion`: disattivare Lenis e saltare tutte le animazioni
  (contenuto già visibile). Verificare con media query prima di registrare ScrollTrigger.

**Route app (`/prenota`, `/area-cliente`, `/gestionale`…)**: niente Lenis, niente GSAP, niente
parallasse. Solo: transizioni hover/focus 150–200ms, `skeleton` shadcn nei caricamenti, toast sonner,
check di conferma (una keyframe CSS). Focus management a ogni cambio step del booking
(portare il focus sul titolo dello step) — è sia UX che a11y.

---

## 6. Responsive & Accessibilità

- Mobile-first: breakpoint chiave `md` (768) e `lg` (1024); hero e griglie foto ridisegnate (non
  compresse) sotto `lg`; tabelle gestionale → card list sotto `md`.
- Tap target ≥ 44×44px (chip, slot orari, nav mobile).
- Contrasti (WCAG AA su chiaro): body `charcoal`/`warm-gray` OK; **oro su chiaro solo per display
  ≥24px, icone e bordi**; testo piccolo dorato → `gold-deep #9A7B1E` (rapporto ~4.6:1 su cream).
- Focus visibile ovunque (ring §2.4); navigazione da tastiera completa nel booking (radio vere per
  servizi/operatori/slot, non div cliccabili); stepper con `aria-current="step"`.
- Immagini: `alt` descrittivi in italiano ("La cabina estetica con lettino e specchiera"); `loading="lazy"`
  sotto la fold; `decoding="async"`; dimensioni esplicite o `aspect-*` per evitare CLS.
- Form: label sempre visibili (no placeholder-as-label), errori associati con `aria-describedby`.
- Lingua: `lang="it"` su `<html>`; date/orari in formato italiano (`formatDateItalian` esiste già).
- Meta viewport: **togliere `maximum-scale=1.0, user-scalable=no`** da `App.tsx` (blocca lo zoom = violazione a11y).

---

## 7. Istruzioni precise per l'implementatore

### 7.1 Token & config
1. Estendere `tailwind.config` → `theme.extend.colors`: cream, cream-deep (chiave `creamDeep`),
   blush, charcoal, warm-gray (`warmGray`), gold, gold-deep (`goldDeep`), gold-tint (`goldTint`),
   success/warn/danger; `fontFamily`: display, sans (Inter), mono; `boxShadow`: card, lift, gold;
   `borderRadius`: lasciare scala default + usare `rounded-[28px]` puntuale.
2. Ripulire `index.css`: eliminare utility legacy hardcoded (`.bg-blush`, `.text-gold`, `.tour-bg`,
   `.glow-gold`, `.text-glow-gold`, `.glitch-effect`, `.speed-blur`, `.animate-spin-slow`,
   `.video-overlay`, `.canvas-container`, CSS three.js) e mappare `.btn-primary`/`.btn-secondary`/
   `.card-elegant`/`.gold-line`/`.nav-pill` sui token. Aggiungere import esplicito di Inter.
3. Sostituire ovunque gli hex `#c19a6b`, `#ede0d0`, `#f9f5f0`, `#fef8f3`, `#666666`, `#333333`
   (AppNavbar, BookingFlow, layout) con i token via classi Tailwind.
4. `src/config.ts` resta la sorgente contenuti landing: aggiornare testi (claim §1), sezioni nav
   (Servizi/Team/Salone/Recensioni/Contatti), e rimuovere config delle sezioni morte.

### 7.2 Asset — crop e uso (originali intoccati)
I 5 file in `public/` sono screenshot con UI Treatwell (frecce + badge). **Mai usarli così come sono**:
rischio marchio Treatwell e aspetto cheap. Procedura (script una tantum, output in `public/images/`
— la cartella esiste già con `.gitkeep`):

| Output (JPEG q85) | Sorgente | Crop (px, da origine) | Uso |
|---|---|---|---|
| `foto-ingresso.jpg` | `Screenshot_..._235658_...jpeg` | x 55–660 · y 0–473 | Hero (foto grande) |
| `foto-barber-1.jpg` | `Screenshot_..._235658_...jpeg` | x 688–1170 · y 0–476 | Galleria (grande) — esclude badge |
| `foto-estetica-1.jpg` | `salone-estetica.png` | x 55–665 · y 0–468 | Hero (foto piccola) |
| `foto-estetica-2.jpg` | `salone-estetica.png` | x 690–1160 · y 0–468 | Galleria |
| `foto-estetica-3.jpg` | `Screenshot_..._235618_...jpeg` | x 55–660 · y 0–478 | Galleria |
| `foto-estetica-4.jpg` | `Screenshot_..._235618_...jpeg` | x 688–1170 · y 0–478 | Galleria (o riserva) |
| `foto-estetica-5.jpg` | `Screenshot_..._235631_...jpeg` | x 55–660 · y 0–479 | Riserva |
| `foto-corridoio.jpg` | `Screenshot_..._235631_...jpeg` | x 688–1170 · y 0–479 | Galleria |

Note: `..._23550_...` è duplicato di `..._235658_...` → non usarlo. I crop x≥688→≤1170 escludono
frecce laterali (bordi esterni) e badge "Top Rated" (angolo alto a dx). Ritaglio centrato verticale
libero se serve ratio diverso. Referenziare **sempre** tramite `assetUrl()` (helper già esistente).
Trattamento foto: nessun filtro pesante; al massimo `warmth` leggero in post; in CSS mai overlay
colorati sopra le foto di galleria (solo sull'hero se servisse leggibilità, gradiente cream dal basso).
Poster fornitori visibili in alcune foto (z.one concept): accettabili in v1, da rifotografare.

**Da sostituire appena possibile (TODO noto)**: servono ≥10 foto reali verticali 4:5 (team al lavoro,
dettagli, ingresso) + 1 orizzontale 3:2 per hero. Fino ad allora i crop sopra coprono dignitosamente.

### 7.3 Struttura sezioni/componenti (da creare vs riusare)
- **Nuovi**: `SiteHeader` (nav landing), `SectionHeading` (eyebrow+H2+gold-line), `ServiceRow`,
  `PhotoCard` (img+caption), `ReviewCard`, `StatCard`, `BookingStepper`, `PageHeader` (app),
  `PromoCard`. Sezioni landing nuove: `ServicesMenu` (sostituisce `TourSchedule`), `TeamSection`,
  `GallerySection` (nuova), `ContactSection`; `ReviewsSection` e `Footer` da riscrivere su token
  (contenuto da config).
- **Riusare**: tutto `src/components/ui` (shadcn), `Avatar`, `useLenis` (solo SiteLayout),
  pattern ScrollTrigger di `AboutSection`, `assetUrl()`, `formatDateItalian`, sonner, recharts,
  react-day-picker.
- **Eliminare**: `AlbumCube`, `ParallaxGallery` (già nel piano), dipendenze three; effetto decode
  nel Hero; marquee; link CTA → treatwell.it.
- Routing: sezioni landing con `id` per ancore (`servizi`, `team`, `salone`, `recensioni`, `contatti`);
  CTA → `<Link to="/prenota">`; deep-link booking via search params.

### 7.4 Testi e dati
- Correggere `src/lib/data.ts`: indirizzo Busto Arsizio (chiedere via/civico esatti al titolare se ignoti),
  verificare orari. Claim e microcopy come da §1/§3. Recensioni reali: importare 3–4 da Treatwell
  (citazione breve + nome proprio abbreviato, es. "Marco R.") oppure marcare TODO.

---

## 8. Criteri di accettazione visiva ("è bello e coerente" se…)

1. **Un solo prodotto**: passando da `/` a `/prenota` a `/gestionale` non cambia nessun colore
   (grep residui `#c19a6b|#ede0d0|#f9f5f0` = 0), stesso font, stessi radius, stesso header/marchio.
2. **Hero a colpo d'occhio**: in 3 secondi si capiscono nome, luogo (Busto Arsizio), cosa offre,
   e il tasto "Prenota ora" è l'elemento più visibile. Nessun effetto speciale che distragga.
3. **Foto pulite**: zero UI Treatwell visibile (frecce, badge) in qualsiasi immagine pubblicata;
   nessuna foto stretchata o pixelata (max upscale 1.2×).
4. **Ritmo**: ogni sezione ha eyebrow+H2+respiro verticale coerente; mai due sezioni consecutive
   con lo stesso sfondo; oro presente ma <10% della superficie.
5. **Contrasto**: nessun testo piccolo oro su chiaro; Lighthouse a11y ≥ 95; zoom 200% usabile;
   tab-navigation completa nel booking con focus visibile.
6. **Motion sobrio**: nessuna animazione oltre 1s; niente animazioni in loop infinite sulla landing;
   con `prefers-reduced-motion` attivo la pagina è statica e completa; app senza Lenis/GSAP
   (verificabile: nessun `ScrollTrigger` attivo fuori da `/`).
7. **Mobile**: a 375px niente scroll orizzontale, CTA hero raggiungibile col pollice, stepper booking
   leggibile, tabelle gestionale convertite in card.
8. **Performance percepita**: LCP hero < 2.5s in dev-build; niente CLS sulle immagini (aspect fissi);
   landing scroll fluido con Lenis, app scroll nativo.
9. **Zero residue da template**: nessun riferimento a music/album/tour/vinyl/decode nel DOM,
   nei testi o nei nomi componente; `TourSchedule` rinominato/rimpiazzato.
10. **Booking = gioiello**: completare una prenotazione da mobile in ≤ 90 secondi senza frizioni
    visive è il test finale di coerenza prodotto.
