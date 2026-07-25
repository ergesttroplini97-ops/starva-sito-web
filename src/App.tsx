// =============================================================================
// APP ROOT - SPA unificata (sito vetrina + app prenotazioni/gestionale)
// =============================================================================
// - BrowserRouter con basename = BASE_URL (compatibile GitHub Pages).
// - Lenis/GSAP attivi SOLO nella route "/" (SiteLayout).
// - L'area /gestionale e' protetta da un gate client-side dichiaratamente
//   NON sicuro (src/lib/ownerAuth.ts) in attesa di Supabase Auth.
// =============================================================================

import { BrowserRouter, Route, Routes } from 'react-router';
import { Toaster } from 'sonner';
import { AppStateProvider } from '@/state/AppStateContext';
import SiteLayout from '@/layouts/SiteLayout';
import AppLayout from '@/layouts/AppLayout';
import OwnerLayout from '@/layouts/OwnerLayout';
import LandingPage from '@/pages/LandingPage';
import BookingPage from '@/pages/BookingPage';
import PromotionsPage from '@/pages/PromotionsPage';
import ClientAreaPage from '@/pages/ClientAreaPage';
import LoginPage from '@/pages/LoginPage';
import OwnerDashboardPage from '@/pages/owner/OwnerDashboardPage';
import OwnerClientsPage from '@/pages/owner/OwnerClientsPage';
import OwnerCalendarPage from '@/pages/owner/OwnerCalendarPage';
import OwnerStaffPage from '@/pages/owner/OwnerStaffPage';
import NotFoundPage from '@/pages/NotFoundPage';

// Con base './' (dev) BASE_URL non e' un basename valido: normalizziamo a '/'.
const rawBase = import.meta.env.BASE_URL || '/';
const basename = rawBase.startsWith('/') ? rawBase.replace(/\/$/, '') || '/' : '/';

const App = () => (
  <AppStateProvider>
    <BrowserRouter basename={basename}>
      <Routes>
        {/* Landing vetrina: unica route con Lenis + GSAP */}
        <Route element={<SiteLayout />}>
          <Route index element={<LandingPage />} />
        </Route>

        {/* Route applicative: niente Lenis/GSAP */}
        <Route element={<AppLayout />}>
          <Route path="/prenota" element={<BookingPage />} />
          <Route path="/promozioni" element={<PromotionsPage />} />
          <Route path="/area-cliente" element={<ClientAreaPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/gestionale" element={<OwnerLayout />}>
            <Route index element={<OwnerDashboardPage />} />
            <Route path="clienti" element={<OwnerClientsPage />} />
            <Route path="calendario" element={<OwnerCalendarPage />} />
            <Route path="dipendenti" element={<OwnerStaffPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
    <Toaster position="bottom-center" richColors />
  </AppStateProvider>
);

export default App;
