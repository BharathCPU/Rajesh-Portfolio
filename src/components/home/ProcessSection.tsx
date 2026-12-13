import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const bentoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const p = bentoRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!p || reduced) return;

    const cards = p.querySelectorAll('.b2');
    gsap.set(cards, { opacity: 0, y: 40 });
    const triggers = ScrollTrigger.batch(cards, {
      start: 'top 88%',
      once: true,
      onEnter: batch =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
        }),
    });

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, []);

  return (
    <section className="proc" aria-labelledby="ap-h">
      <div className="wrap">
        <div className="shead">
          <h2 className="h2" id="ap-h">
            <span className="ln">
              <span>From problem framing to production</span>
            </span>
          </h2>
          <div className="r rv">
            <p>
              Every ML and AI project takes time for domain knowledge, problem understanding, data
              preparation, and rigorous validation.
            </p>
          </div>
        </div>
        <div className="bento2" data-bento ref={bentoRef}>
          <article className="b2 b2-ph b2-1">
            <img
              src="/assets/rajesh-desk.jpg"
              alt="Rajesh working on data analysis"
              loading="lazy"
              style={{ objectPosition: '50% 18%' }}
            />
            <span className="mono tn b2-m">
              01 <span>Phase 1</span>
            </span>
            <div>
              <h3>Domain &amp; Problem Framing</h3>
              <p>
                Understanding the business or scientific context, defining success metrics, and
                framing the ML task before touching a model.
              </p>
            </div>
          </article>
          <article className="b2 b2-tx b2-2">
            <span className="mono tn b2-m">
              02 <span>Phase 2</span>
            </span>
            <div>
              <h3>Data &amp; Feature Engineering</h3>
              <p>
                Exploratory analysis, handling missing values and class imbalance, and engineering
                domain-relevant features or document chunks.
              </p>
            </div>
          </article>
          <article className="b2 b2-tx b2-3">
            <span className="mono tn b2-m">
              03 <span>Phase 3</span>
            </span>
            <div>
              <h3>Modeling &amp; Iteration</h3>
              <p>
                Benchmarking baselines against tree ensembles, CNNs, or RAG pipelines with
                cross-validation and hyperparameter tuning.
              </p>
            </div>
          </article>
          <article className="b2 b2-ph b2-4">
            <img
              src="/assets/rajesh-launch.jpg"
              alt="Rajesh reviewing model evaluation"
              loading="lazy"
              style={{ objectPosition: '50% 14%' }}
            />
            <span className="mono tn b2-m">
              04 <span>Phase 4</span>
            </span>
            <div>
              <h3>Evaluation &amp; Deployment</h3>
              <p>
                Testing generalization on unseen data, checking edge cases and hallucinations, and
                packaging clean, reproducible pipelines.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
