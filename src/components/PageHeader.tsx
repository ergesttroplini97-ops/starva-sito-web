// ============================================
// PAGE HEADER - intestazione pagine app
// eyebrow + H1 display + sottotitolo
// ============================================

import React from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, title, subtitle }) => (
  <header className="mb-8">
    <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.25em] text-goldDeep">
      {eyebrow}
    </span>
    <h1 className="font-display text-4xl text-ink">{title}</h1>
    {subtitle && <p className="mt-2 text-sm text-warmGray md:text-base">{subtitle}</p>}
  </header>
);

export default PageHeader;
