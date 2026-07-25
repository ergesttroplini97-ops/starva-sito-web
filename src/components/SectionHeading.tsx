// ============================================
// SECTION HEADING - eyebrow + H2 + gold-line
// ============================================

import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  note?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  note,
  align = 'center',
}) => (
  <div className={align === 'center' ? 'text-center' : 'text-left'} data-reveal-item>
    <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.25em] text-goldDeep md:text-xs">
      {eyebrow}
    </span>
    <h2 className="font-display text-4xl leading-tight text-ink md:text-5xl lg:text-6xl">
      {title}
    </h2>
    <div className={`gold-line mt-6 w-24 ${align === 'center' ? 'mx-auto' : ''}`} />
    {note && <p className="mt-4 text-sm text-warmGray md:text-base">{note}</p>}
  </div>
);

export default SectionHeading;
