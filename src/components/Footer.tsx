import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { DoubleArrow } from './ArrowIcon';

export function Footer() {
  const wordRef = useRef<HTMLParagraphElement>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>('.fwc > span'));
    if (!spans.length) return;

    const cur = spans.map(() => 640);
    const tgt = spans.map(() => 640);
    let raf = 0;

    const tick = () => {
      let moving = false;
      for (let i = 0; i < spans.length; i++) {
        const diff = tgt[i] - cur[i];
        if (Math.abs(diff) > 0.4) {
          cur[i] += diff * 0.14;
          spans[i].style.setProperty('--w', cur[i].toFixed(1));
          moving = true;
        } else if (cur[i] !== tgt[i]) {
          cur[i] = tgt[i];
          spans[i].style.setProperty('--w', String(tgt[i]));
        }
      }
      raf = moving ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const sigma = Math.max(140, el.clientWidth * 0.16);
      spans.forEach((sp, i) => {
        const rect = sp.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const dx = e.clientX - cx;
        const factor = Math.exp(-(dx * dx) / (2 * sigma * sigma));
        tgt[i] = 120 + factor * 780; // 120 (hairline) -> 900 (ultra-bold)
      });
      start();
    };

    const onLeave = () => {
      for (let i = 0; i < tgt.length; i++) tgt[i] = 640;
      start();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <footer className="ft" data-ft>
      <div className="ft-in">
        <div className="wrap">
          <div className="ft-grid">
            <div className="ft-mail">
              <span className="mono">Say hello</span>
              <a href="mailto:chapparajesh64@gmail.com" className="ft-big">
                chapparajesh64@gmail.com
                <DoubleArrow className="ft-big-ar" />
              </a>
              <div className="ft-now">
                <p>
                  <span className="live" />
                  Open to Data Science &amp; AI roles
                </p>
                <p className="mono">ML, Deep Learning, RAG &amp; Agentic AI</p>
              </div>
            </div>
            <nav className="ft-links" aria-label="Footer">
              <div>
                <h4 aria-level={2}>Site</h4>
                <ul>
                  <li>
                    <Link to="/works/">Works</Link>
                  </li>
                  <li>
                    <Link to="/about/">About</Link>
                  </li>
                  <li>
                    <Link to="/contact/">Contact</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 aria-level={2}>Follow</h4>
                <ul>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/rajesh-sappa-b28b6b370/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/RajeshSappa"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <p className="ft-word rv" aria-hidden="true" data-word ref={wordRef}>
            {'Rajesh'.split('').map((ch, idx) => (
              <span className="fwc" key={idx}>
                <span>{ch}</span>
              </span>
            ))}
          </p>
          <div className="ft-bot">
            <span>© 2026 Rajesh. Data Scientist.</span>
            <nav aria-label="Legal">
              <Link to="/privacy-policy/">Privacy</Link>
              <Link to="/terms/">Terms</Link>
              <button type="button" className="ft-top-btn" data-top onClick={scrollToTop}>
                Back to top <span aria-hidden="true">↑</span>
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
