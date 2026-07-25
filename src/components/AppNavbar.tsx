// ============================================
// APP NAVBAR - Navigazione delle pagine applicative
// Stesso marchio/token della landing (un solo prodotto).
// ============================================

import React from 'react';
import { NavLink } from 'react-router';
import { Lock } from 'lucide-react';
import { useAppState } from '@/state/AppStateContext';
import { isOwnerSessionActive } from '@/lib/ownerAuth';
import { BrandMark } from '@/components/SiteHeader';

const NAV_ITEMS = [
  { to: '/prenota', label: 'Prenota' },
  { to: '/promozioni', label: 'Promozioni' },
  { to: '/area-cliente', label: 'Area Cliente' },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
   ${isActive ? 'text-goldDeep underline decoration-gold decoration-2 underline-offset-8' : 'text-warmGray hover:bg-creamDeep hover:text-charcoal'}`;

export const AppNavbar: React.FC = () => {
  const ownerActive = isOwnerSessionActive();

  return (
    <nav className="sticky top-0 z-50 border-b border-charcoal/5 bg-cream/80 backdrop-blur">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="flex h-16 items-center justify-between gap-2">
          <BrandMark compact />

          {/* Nav pubblica */}
          <div className="hidden items-center gap-1 sm:flex">
            {NAV_ITEMS.map(item => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Accesso gestionale (discreto) */}
          <NavLink
            to={ownerActive ? '/gestionale' : '/login'}
            className="flex items-center gap-1.5 rounded-full border border-charcoal/15 px-3.5 py-2 text-xs font-medium text-warmGray transition-colors hover:border-gold hover:text-goldDeep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Lock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Gestionale</span>
          </NavLink>
        </div>

        {/* Nav mobile */}
        <div className="flex items-center gap-1 overflow-x-auto pb-2 sm:hidden">
          {NAV_ITEMS.map(item => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export const AppFooter: React.FC = () => {
  const { state } = useAppState();
  return (
    <footer className="border-t border-charcoal/5 bg-cream py-6">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <p className="font-mono text-[11px] text-warmGray">
          {state.salon.name} · {state.salon.location}
        </p>
      </div>
    </footer>
  );
};

export default AppNavbar;
