// ============================================
// REVIEWS SECTION - aggregato + citazioni (niente slider)
// Sinistra: card aggregato rating. Destra: 2x2 ReviewCard.
// Treatwell citato solo come fonte recensioni (link secondario).
// ============================================

import { Star, ExternalLink } from 'lucide-react';
import { landingReviews, treatwellUrl } from '@/config';
import { useAppState } from '@/state/AppStateContext';
import SectionHeading from '@/components/SectionHeading';
import ReviewCard from '@/components/ReviewCard';
import useReveal from '@/hooks/useReveal';

const ReviewsSection = () => {
  const { state } = useAppState();
  const { rating, reviews } = state.salon;
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id="recensioni" ref={sectionRef} className="bg-blush py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="RECENSIONI"
          title={
            <>
              La parola alle <em className="italic text-gold">clienti</em>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Aggregato */}
          <div className="lg:col-span-4" data-reveal-item>
            <div className="card-elegant p-8 text-center lg:sticky lg:top-24">
              <p className="font-display text-8xl leading-none text-gold">
                {String(rating).replace('.', ',')}
              </p>
              <div className="mt-4 flex justify-center gap-1" aria-label={`${rating} stelle su 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-4 text-sm text-warmGray">{reviews} recensioni su Treatwell</p>
              <a
                href={treatwellUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm text-warmGray underline decoration-charcoal/20 underline-offset-4 transition-colors hover:text-goldDeep"
              >
                Leggile tutte su Treatwell
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Citazioni */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {landingReviews.map(review => (
              <div key={review.id} data-reveal-item>
                <ReviewCard name={review.name} service={review.service} text={review.text} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
