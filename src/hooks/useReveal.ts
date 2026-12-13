import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScrollAndReveals(key: string) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafCb: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.1,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis.on('scroll', ScrollTrigger.update);
      rafCb = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCb);
      gsap.ticker.lagSmoothing(0);
    }

    // Reveal .rv and .ln elements on intersection
    const targets = Array.from(document.querySelectorAll('.rv, .ln, [data-word]'));
    if (reduced) {
      targets.forEach(el => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      targets.forEach(el => io.observe(el));

      return () => {
        io.disconnect();
        if (rafCb) gsap.ticker.remove(rafCb);
        lenis?.destroy();
        ScrollTrigger.getAll().forEach(st => st.kill());
      };
    }

    return () => {
      if (rafCb) gsap.ticker.remove(rafCb);
      lenis?.destroy();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [key]);
}
