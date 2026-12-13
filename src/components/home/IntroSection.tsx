import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Bot,
  Brain,
  Code2,
  Cpu,
  Database,
  FileSearch,
  Layers,
  MessageSquareCode,
  Sparkles,
  Table2,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TRAIL_IMAGES = [
  '/assets/projects/ecommerce-rag.jpg',
  '/assets/projects/ev-car.jpg',
  '/assets/projects/used-car.jpg',
  '/assets/projects/pulsar-star.jpg',
  '/assets/projects/iris.jpg',
  '/assets/projects/alien-vs-predator.jpg',
  '/assets/projects/fashion-mnist.jpg',
  '/assets/projects/rain-prediction.jpg',
];

const TECH_STACK = [
  { name: 'Python', Icon: Code2 },
  { name: 'SQL', Icon: Database },
  { name: 'NumPy', Icon: Cpu },
  { name: 'Pandas', Icon: Table2 },
  { name: 'Machine Learning', Icon: Brain },
  { name: 'Deep Learning', Icon: Layers },
  { name: 'NLP', Icon: MessageSquareCode },
  { name: 'Gen AI', Icon: Sparkles },
  { name: 'RAG', Icon: FileSearch },
  { name: 'Agentic AI', Icon: Bot },
];

export function IntroSection() {
  const secRef = useRef<HTMLElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [revealedCount, setRevealedCount] = useState(1);

  // Cursor image trail
  useEffect(() => {
    const a = secRef.current;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!a || !fine || reduced) return;

    const imgs = Array.from(a.querySelectorAll<HTMLImageElement>('.trail img'));
    gsap.set(imgs, { opacity: 0, scale: 0.6 });
    let n = 0;
    let rx = 0;
    let ry = 0;

    const onMove = (e: PointerEvent) => {
      const s = a.getBoundingClientRect();
      const c = e.clientX - s.left;
      const l = e.clientY - s.top;
      if (Math.hypot(c - rx, l - ry) < 110) return;
      rx = c;
      ry = l;
      const u = imgs[n++ % imgs.length];
      if (!u) return;
      const d = u.offsetWidth;
      const f = u.offsetHeight;
      gsap.killTweensOf(u);
      gsap.set(u, {
        x: c - d / 2,
        y: l - f / 2,
        opacity: 1,
        scale: 0.6,
        rotate: gsap.utils.random(-8, 8),
        zIndex: n,
      });
      gsap
        .timeline()
        .to(u, { scale: 1, duration: 0.5, ease: 'expo.out' })
        .to(u, { opacity: 0, scale: 0.85, y: '+=40', duration: 0.7, ease: 'power2.in' }, 0.55);
    };

    a.addEventListener('pointermove', onMove);
    return () => a.removeEventListener('pointermove', onMove);
  }, []);

  // Scroll-driven Tech Stack Scale
  useEffect(() => {
    const scaleEl = scaleRef.current;
    const fillEl = fillRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!scaleEl || !fillEl) return;

    if (reduced) {
      fillEl.style.transform = 'scaleX(1)';
      setRevealedCount(TECH_STACK.length);
      return;
    }

    const st = ScrollTrigger.create({
      trigger: scaleEl,
      start: 'top 82%',
      end: 'bottom 42%',
      scrub: true,
      onUpdate: self => {
        const p = Math.max(0.08, self.progress);
        fillEl.style.transform = `scaleX(${p})`;
        const count = Math.min(
          TECH_STACK.length,
          Math.max(1, Math.ceil(self.progress * TECH_STACK.length))
        );
        setRevealedCount(count);
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section className="intro" aria-labelledby="intro-h" data-trail ref={secRef}>
      <div className="trail" aria-hidden="true">
        {TRAIL_IMAGES.map((src, i) => (
          <img key={i} src={src} alt="" loading="lazy" />
        ))}
      </div>
      <div className="wrap">
        <h2 className="stmt" id="intro-h">
          <span className="ln">
            <span>Data tells a story.</span>
          </span>{' '}
          <span className="ln">
            <span>I turn it into insights.</span>
          </span>{' '}
          <span className="ln">
            <span className="dim2">I build intelligent solutions</span>
          </span>{' '}
          <span className="ln">
            <span className="dim2">using data, machine learning and AI.</span>
          </span>
        </h2>

        <div className="ts-scale rv" ref={scaleRef} aria-label="Tech stack scale">
          <div className="ts-head">
            <span>Tech Stack · Scale</span>
            <span className="ts-count tn">
              {String(revealedCount).padStart(2, '0')} / {String(TECH_STACK.length).padStart(2, '0')}
            </span>
          </div>
          <div className="ts-track" aria-hidden="true">
            <div className="ts-fill" ref={fillRef} />
          </div>
          <div className="ts-grid">
            {TECH_STACK.map((tech, idx) => {
              const Icon = tech.Icon;
              const isOn = idx < revealedCount;
              const isCur = idx === revealedCount - 1;
              return (
                <div
                  key={tech.name}
                  className={`ts-item${isOn ? ' on' : ''}${isCur ? ' active-node' : ''}`}
                >
                  <div className="ts-top tn">
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="ts-name">{tech.name}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="cols">
          <div className="rv">
            <h3>What I do</h3>
            <p>
              End-to-end machine learning pipelines, predictive models, NLP systems, and Gen AI
              applications built for real-world scale.
            </p>
          </div>
          <div className="rv">
            <h3>How I work</h3>
            <p>
              From raw data exploration and feature engineering in Python and SQL to production
              RAG and Agentic AI workflows.
            </p>
          </div>
          <div className="rv">
            <h3>What you get</h3>
            <p>
              Explainable insights, reliable model performance, and intelligent systems that solve
              measurable problems.{' '}
              <a className="tl" href="#about">
                About me
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
