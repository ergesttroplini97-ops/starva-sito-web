// ============================================
// REVIEW CARD - citazione cliente
// ============================================

import React from 'react';
import { Star } from 'lucide-react';

interface ReviewCardProps {
  name: string;
  service: string;
  text: string;
  rating?: number;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ name, service, text, rating = 5 }) => (
  <article className="card-elegant p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift md:p-8">
    <span className="font-display text-5xl leading-none text-gold" aria-hidden="true">
      &ldquo;
    </span>
    <p className="mt-2 italic leading-relaxed text-charcoal">{text}</p>
    <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4">
      <div>
        <p className="font-medium text-charcoal">{name}</p>
        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.2em] text-warmGray">
          {service}
        </p>
      </div>
      <div className="flex gap-0.5" aria-label={`${rating} stelle su 5`}>
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
        ))}
      </div>
    </div>
  </article>
);

export default ReviewCard;
