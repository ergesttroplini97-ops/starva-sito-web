// ============================================
// TEAM SECTION - "Le mani che ti coccolano"
// Griglia operatori dal seed: Avatar, nome, specialita', rating.
// ============================================

import { Link } from 'react-router';
import { Star } from 'lucide-react';
import { useAppState } from '@/state/AppStateContext';
import { CATEGORY_LABELS } from '@/lib/data';
import { Avatar } from '@/components/Avatar';
import SectionHeading from '@/components/SectionHeading';
import useReveal from '@/hooks/useReveal';

const TeamSection = () => {
  const { state } = useAppState();
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id="team" ref={sectionRef} className="bg-cream py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="IL TEAM"
          title={
            <>
              Le mani che ti <em className="italic text-gold">coccolano</em>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
          {state.salon.operators.map(op => (
            <article
              key={op.id}
              data-reveal-item
              className="card-elegant p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lift md:p-6"
            >
              <div className="mx-auto w-fit">
                <Avatar name={op.name} size={72} />
              </div>
              <h3 className="mt-4 font-display text-xl text-charcoal">{op.name}</h3>
              <div className="mt-1 flex items-center justify-center gap-1">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                <span className="text-xs text-warmGray">{String(op.rating).replace('.', ',')}</span>
              </div>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {op.specialties.map(sp => (
                  <span
                    key={sp}
                    className="rounded-full bg-creamDeep px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-warmGray"
                  >
                    {CATEGORY_LABELS[sp] || sp}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-warmGray" data-reveal-item>
          <Link to="/prenota" className="font-semibold text-goldDeep hover:underline">
            Scegli il tuo operatore in fase di prenotazione →
          </Link>
        </p>
      </div>
    </section>
  );
};

export default TeamSection;
