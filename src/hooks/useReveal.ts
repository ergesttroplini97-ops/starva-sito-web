import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/hooks/useLenis';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveal on-scroll per le sezioni della landing:
 * fade-up (y:32) una tantum a "top 80%", stagger opzionale sui figli
 * marcati con [data-reveal-item]. Con prefers-reduced-motion non fa nulla
 * (il contenuto resta visibile). Usare SOLO nella route "/".
 */
export const useReveal = <T extends HTMLElement>(stagger = 0.08): RefObject<T | null> => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('[data-reveal-item]');
      const tweenTargets = targets.length > 0 ? targets : el;

      gsap.fromTo(
        tweenTargets,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: targets.length > 0 ? stagger : 0,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [stagger]);

  return ref;
};

export default useReveal;
