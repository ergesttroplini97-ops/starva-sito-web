// ============================================
// STAT CARD - KPI card per area cliente / gestionale
// ============================================

import React from 'react';

interface StatCardProps {
  label: string;
  value: React.ReactNode;
  sub?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, sub, icon, children }) => (
  <div className="rounded-2xl border border-charcoal/5 bg-white p-5 shadow-card">
    <div className="flex items-center gap-3">
      {icon && (
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-goldTint text-goldDeep">
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-[10px] font-medium uppercase tracking-wider text-warmGray">{label}</p>
        <p className="font-display text-2xl text-charcoal">{value}</p>
        {sub && <p className="text-[11px] text-warmGray">{sub}</p>}
      </div>
    </div>
    {children}
  </div>
);

export default StatCard;
