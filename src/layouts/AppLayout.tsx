// ============================================
// APP LAYOUT - Pagine applicative (NIENTE Lenis/GSAP)
// ============================================

import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { AppNavbar, AppFooter } from '@/components/AppNavbar';

const AppLayout = () => {
  const { pathname } = useLocation();

  // Torna in cima a ogni cambio route
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-creamDeep">
      <AppNavbar />
      <main className="pb-12">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
};

export default AppLayout;
