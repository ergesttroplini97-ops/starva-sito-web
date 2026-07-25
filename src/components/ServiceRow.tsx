// ============================================
// SERVICE ROW - riga listino stile menu elegante
// nome — linea puntinata — durata — prezzo
// ============================================

import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/types';

interface ServiceRowProps {
  service: Service;
  onClick?: () => void;
  selected?: boolean;
}

export const ServiceRow: React.FC<ServiceRowProps> = ({ service, onClick, selected = false }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={`group flex w-full items-baseline gap-3 rounded-xl px-4 py-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
      selected ? 'bg-white shadow-card' : 'hover:bg-white/60'
    }`}
  >
    <span className="font-display text-xl text-charcoal">{service.name}</span>
    <span className="mx-1 flex-1 border-b border-dotted border-charcoal/20" aria-hidden="true" />
    <span className="font-mono text-xs text-warmGray">{service.duration}&prime;</span>
    <span className="font-display text-xl text-charcoal">€ {service.price}</span>
    <ArrowRight
      className={`h-4 w-4 self-center text-gold transition-all duration-200 ${
        selected ? 'opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
      }`}
      aria-hidden="true"
    />
  </button>
);

export default ServiceRow;
