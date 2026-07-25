// ============================================
// OWNER LAYOUT - Area gestionale protetta
// Guard client-side TEMPORANEA (non e' auth reale): vedi src/lib/ownerAuth.ts.
// Fase 2: sostituire con Supabase Auth + route guard server-side.
// ============================================

import React from 'react';
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { CalendarDays, LayoutDashboard, LogOut, Users, UserCheck } from 'lucide-react';
import { endOwnerSession, isOwnerSessionActive } from '@/lib/ownerAuth';

const OWNER_NAV = [
  { to: '/gestionale', label: 'Panoramica', icon: LayoutDashboard, end: true },
  { to: '/gestionale/clienti', label: 'Clienti', icon: Users, end: false },
  { to: '/gestionale/calendario', label: 'Calendario', icon: CalendarDays, end: false },
  { to: '/gestionale/dipendenti', label: 'Dipendenti', icon: UserCheck, end: false },
];

const OwnerLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (!isOwnerSessionActive()) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  const handleLogout = () => {
    endOwnerSession();
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      {/* Sub-navigazione gestionale (tabs orizzontali) */}
      <div className="mb-6 flex items-center justify-between gap-2 overflow-x-auto border-b border-charcoal/10 py-4">
        <nav className="flex items-center gap-1" aria-label="Navigazione gestionale">
          {OWNER_NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold
                 ${isActive ? 'bg-goldTint text-goldDeep' : 'text-warmGray hover:bg-creamDeep hover:text-charcoal'}`
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex flex-shrink-0 items-center gap-2">
          <span className="hidden rounded-full bg-charcoal px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cream sm:inline">
            Gestione
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-full px-3 py-2 text-xs text-warmGray transition-colors hover:bg-creamDeep hover:text-goldDeep"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Esci</span>
          </button>
        </div>
      </div>

      <Outlet />
    </div>
  );
};

export default OwnerLayout;
