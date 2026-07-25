// ============================================
// BOOKING STEPPER - 6 passi del flusso prenotazione
// Desktop: cerchi numerati + linee. Mobile: "Passo N di 6" + barra.
// ============================================

import React from 'react';
import { Check } from 'lucide-react';

export interface StepDef {
  n: number;
  label: string;
}

interface BookingStepperProps {
  steps: StepDef[];
  current: number;
}

export const BookingStepper: React.FC<BookingStepperProps> = ({ steps, current }) => (
  <>
    {/* Desktop */}
    <ol className="mb-8 hidden items-center sm:flex" aria-label="Avanzamento prenotazione">
      {steps.map((s, i) => {
        const done = current > s.n;
        const active = current === s.n;
        return (
          <React.Fragment key={s.n}>
            <li
              className="flex flex-col items-center"
              aria-current={active ? 'step' : undefined}
            >
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold transition-all duration-200 ${
                  done
                    ? 'bg-gold text-white'
                    : active
                      ? 'border-2 border-gold text-goldDeep ring-4 ring-gold/15'
                      : 'border border-charcoal/15 text-warmGray'
                }`}
              >
                {done && s.n < steps.length ? <Check className="h-4 w-4" /> : s.n}
              </div>
              <span
                className={`mt-1.5 text-[10px] font-medium ${
                  done || active ? 'text-goldDeep' : 'text-warmGray'
                }`}
              >
                {s.label}
              </span>
            </li>
            {i < steps.length - 1 && (
              <li
                aria-hidden="true"
                className={`mx-2 mb-5 h-px flex-1 ${current > s.n ? 'bg-gold' : 'bg-charcoal/15'}`}
              />
            )}
          </React.Fragment>
        );
      })}
    </ol>

    {/* Mobile */}
    <div className="mb-6 sm:hidden" aria-label={`Passo ${current} di ${steps.length}`}>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-sm font-medium text-charcoal">{steps[current - 1]?.label}</span>
        <span className="font-mono text-xs text-warmGray">
          Passo {current} di {steps.length}
        </span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-charcoal/10">
        <div
          className="h-full rounded-full bg-gold transition-all duration-300"
          style={{ width: `${(current / steps.length) * 100}%` }}
        />
      </div>
    </div>
  </>
);

export default BookingStepper;
