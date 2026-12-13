import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HeroArrow } from '../ArrowIcon';

const L = [
  0, 3.91, 5.74, 7.26, 8.5, 9.59, 10.55, 11.42, 12.26, 13.05, 13.79, 14.54, 15.26, 15.96, 16.62,
  17.27, 17.91, 18.53, 19.14, 19.71, 20.29, 20.87, 21.43, 21.98, 22.52, 23.05, 23.59, 24.13, 24.67,
  25.21, 25.72, 26.25, 26.77, 27.3, 27.82, 28.34, 28.86, 29.36, 29.86, 30.35, 30.85, 31.34, 31.83,
  32.31, 32.8, 33.27, 33.75, 34.23, 34.72, 35.21, 35.69, 36.18, 36.65, 37.13, 37.62, 38.11, 38.59,
  39.07, 39.56, 40.04, 40.52, 41, 41.5, 42, 42.51, 43.02, 43.54, 44.07, 44.61, 45.15, 45.7, 46.26,
  46.82, 47.38, 47.94, 48.51, 49.08, 49.66, 50.23, 50.82, 51.42, 52.03, 52.66, 53.29, 53.93, 54.61,
  55.3, 56, 56.73, 57.47, 58.22, 59.01, 59.82, 60.68, 61.58, 62.54, 63.53, 64.56, 65.6, 66.64, 69,
];
const N = 70;
const M = 20;
const Q = 0.195;
const D = [792, 550.5, 1971.7, 1467.8] as const;

export function HeroSection({ ready }: { ready: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tagORef = useRef<HTMLSpanElement>(null);
  const tagCRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    document.body.classList.add('ah-home');
    const hero = heroRef.current;
    const onScroll = () => {
      if (!hero) return;
      document.body.classList.toggle('ah-past', hero.getBoundingClientRect().bottom < 90);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      document.body.classList.remove('ah-home', 'ah-past');
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Layout fitting + reveal
  useEffect(() => {
    const isDesktop = () => window.innerWidth > 900;
    const fitTitle = () => {
      const n = heroRef.current;
      const r = boxRef.current;
      const i = panelRef.current;
      const a = nameRef.current;
      const s = tagORef.current;
      const c = tagCRef.current;
      const l = logoRef.current;
      if (!n || !r || !i || !a || !s || !c || !l) return;

      const e = parseFloat(getComputedStyle(l).left) || 18;
      const t = parseFloat(getComputedStyle(i).right) || 12;
      const o = isDesktop() ? n.clientWidth - i.offsetWidth - t * 2 - e * 0.6 : r.clientWidth;
      a.style.fontSize = '100px';
      const p = a.getBoundingClientRect();
      const m = isDesktop() ? e + 92 : 84;
      const h = isDesktop() ? n.clientHeight - m - 230 : 10000;
      const g = isDesktop() ? Math.min(n.clientHeight * 0.5, h) : r.clientHeight * 0.26;
      if (p.width > 0 && p.height > 0) {
        a.style.fontSize = Math.min((100 * (o - 2 * e)) / p.width, (100 * g) / p.height) + 'px';
      }
      const d = e;
      const f = isDesktop() ? e + 92 : 84;
      a.style.left = d + 'px';
      a.style.top = f + 'px';
      const rect = a.getBoundingClientRect();
      const boxRect = r.getBoundingClientRect();
      s.style.left = d + 'px';
      s.style.top = f - 17 + 'px';
      c.style.left = rect.right - boxRect.left - 34 + 'px';
      c.style.top = rect.bottom - boxRect.top + 9 + 'px';
    };

    const run = async () => {
      if (document.fonts) await document.fonts.ready;
      fitTitle();
      if (ready) {
        requestAnimationFrame(() => wrapRef.current?.classList.add('is-in'));
      }
    };
    run();
    window.addEventListener('resize', fitTitle);
    return () => window.removeEventListener('resize', fitTitle);
  }, [ready]);

  // 70-frame head-turn canvas + subtle horizontal parallax
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const x = c.getContext('2d');
    if (!x) return;

    const B = '/wp-content/themes/ashish/assets/img/ah/turn-ps/';
    const F: HTMLImageElement[] = [];
    let cur = Q;
    let tgt = Q;
    let shown = '';
    let raf = 0;
    let S = 0;
    let m = 0;
    let h = 0;
    let paraRaf = 0;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const pos = (q: number) => {
      const s = Math.max(0, Math.min(1, q)) * (L.length - 1);
      const k = Math.min(L.length - 2, Math.floor(s));
      return L[k] + (L[k + 1] - L[k]) * (s - k);
    };

    const ok = (i: number) => Boolean(F[i] && F[i].complete && F[i].naturalWidth > 0);

    const draw = (p: number) => {
      if (!S) return;
      p = Math.max(0, Math.min(N - 1, p));
      let a = -1;
      let b = -1;
      for (let i = Math.floor(p); i >= 0; i--) {
        if (ok(i)) {
          a = i;
          break;
        }
      }
      for (let i = Math.floor(p) + 1; i < N; i++) {
        if (ok(i)) {
          b = i;
          break;
        }
      }
      if (a < 0) {
        a = b;
        b = -1;
      }
      if (a < 0) return;
      const t = b < 0 ? 0 : (p - a) / (b - a);
      if (t <= 0.01) b = -1;
      const key = a + ':' + (b < 0 ? 0 : b + ':' + Math.round(t * 64));
      if (key === shown) return;
      x.clearRect(0, 0, 3600, 2010);
      x.globalAlpha = 1;
      x.drawImage(F[a], D[0], D[1], D[2], D[3]);
      if (b >= 0) {
        x.globalAlpha = t;
        x.drawImage(F[b], D[0], D[1], D[2], D[3]);
        x.globalAlpha = 1;
      }
      shown = key;
    };

    const fit = () => {
      const bw = c.clientWidth;
      const bh = c.clientHeight;
      if (!bw || !bh) return;
      const cs = getComputedStyle(c);
      const z = parseFloat(cs.scale) || 1;
      const f =
        cs.objectFit === 'cover'
          ? Math.max(bw / 3600, bh / 2010)
          : Math.min(bw / 3600, bh / 2010);
      const k = Math.min(1, f * z * Math.min(2, window.devicePixelRatio || 1));
      const W = Math.round(3600 * k);
      const H = Math.round(2010 * k);
      if (W === c.width && S) return;
      c.width = W;
      c.height = H;
      S = k;
      x.setTransform(k, 0, 0, k, 0, 0);
      x.imageSmoothingQuality = 'high';
      shown = '';
      draw(pos(cur));
    };

    const load = (i: number) => {
      if (F[i]) return Promise.resolve();
      return new Promise<void>(res => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = im.onerror = () => res();
        im.src = B + String(i).padStart(2, '0') + '.webp';
        F[i] = im;
      });
    };

    const tick = () => {
      raf = 0;
      cur += (tgt - cur) * 0.09;
      if (Math.abs(tgt - cur) < 0.0005) cur = tgt;
      draw(pos(cur));
      if (cur !== tgt) raf = requestAnimationFrame(tick);
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(fit);
    ro.observe(c);
    fit();
    load(M).then(() => {
      if (ok(M)) draw(M);
    });

    if (reduced) {
      return () => ro.disconnect();
    }

    const P = Math.floor(pos(Q + 0.56 * (1 - Q)));
    const rest = () => {
      for (let i = 0; i < N; i++) {
        if (fine || i % 6 === 0 || i === N - 1 || i === P || i === P + 1) load(i);
      }
    };
    const full = () => {
      for (let i = 0; i < N; i++) {
        if (i % 2 === 0 || i === N - 1) load(i);
      }
    };

    let kicked = false;
    const kick = () => {
      if (kicked) return;
      kicked = true;
      rest();
    };
    const timer = window.setTimeout(kick, 800);

    const map = (u: number) => (u < 0.5 ? u * 2 * Q : Q + (u - 0.5) * 2 * (1 - Q));

    const onPointerMove = (e: PointerEvent) => {
      m = e.clientX / window.innerWidth - 0.5;
      if (fine) {
        kick();
        tgt = map(Math.max(0, Math.min(1, e.clientX / window.innerWidth)));
        go();
      }
    };
    const onPointerLeave = () => {
      tgt = Q;
      go();
    };

    const paraLoop = () => {
      h += (m - h) * 0.06;
      if (window.innerWidth > 900) {
        c.style.transform = `translateX(${h * 10}px)`;
      }
      paraRaf = requestAnimationFrame(paraLoop);
    };
    paraRaf = requestAnimationFrame(paraLoop);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);

    // Touch swipe on mobile
    const heroEl = heroRef.current;
    let sx = 0, sy = 0, su = 0.5, u = 0.5, drag = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      full();
      sx = e.clientX;
      sy = e.clientY;
      su = u;
      drag = 1;
    };
    const onTouchMove = (e: PointerEvent) => {
      if (!drag || !heroEl) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (drag === 1) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        drag = Math.abs(dx) > Math.abs(dy) ? 2 : 0;
        if (!drag) return;
      }
      u = Math.max(0, Math.min(1, su + dx / (heroEl.clientWidth * 0.7)));
      tgt = map(u);
      go();
    };
    const onUp = () => {
      drag = 0;
    };

    if (!fine && heroEl) {
      heroEl.style.touchAction = 'pan-y';
      heroEl.addEventListener('pointerdown', onDown, { passive: true });
      heroEl.addEventListener('pointermove', onTouchMove, { passive: true });
      heroEl.addEventListener('pointerup', onUp);
      heroEl.addEventListener('pointercancel', onUp);
    }

    return () => {
      ro.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(paraRaf);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      if (heroEl) {
        heroEl.removeEventListener('pointerdown', onDown);
        heroEl.removeEventListener('pointermove', onTouchMove);
        heroEl.removeEventListener('pointerup', onUp);
        heroEl.removeEventListener('pointercancel', onUp);
      }
    };
  }, []);

  const openMobileMenu = () => {
    const burger = document.querySelector('.hd .burger') as HTMLButtonElement | null;
    burger?.click();
  };

  return (
    <div className="ahw" data-ahw ref={wrapRef}>
      <section className="ah-hero" data-hero ref={heroRef} aria-label="Introduction">
        <div className="ah-stagebox" data-box ref={boxRef}>
          <div className="ah-glow" />
          <div className="ah-haze" />
          <div className="ah-clip" style={{ zIndex: 2 }}>
            <h1 className="ah-name" data-name ref={nameRef} aria-label="Rajesh, Data Scientist">
              {'Rajesh'.split('').map((ch, idx) => (
                <span key={idx} aria-hidden="true">
                  {ch}
                </span>
              ))}
            </h1>
            <span className="ah-tag" data-tag-o ref={tagORef} aria-hidden="true">
              &lt;h1&gt;
            </span>
            <span className="ah-tag" data-tag-c ref={tagCRef} aria-hidden="true">
              &lt;/h1&gt;
            </span>
          </div>
          <canvas
            ref={canvasRef}
            className="ah-cut"
            width={3600}
            height={2010}
            data-cut
            role="img"
            aria-label="Flat vector illustration of Ashish, chin raised, turning his head to follow the cursor"
          />
          <Link className="ah-logo" to="/" ref={logoRef}>
            <img
              className="ah-logo-av"
              src="/assets/rajesh-avatar.jpg"
              alt="Rajesh"
              width={34}
              height={34}
              style={{ objectPosition: '50% 25%' }}
            />
            Rajesh
          </Link>
          <button
            className="ah-menu"
            type="button"
            aria-label="Open menu"
            data-ah-burger
            onClick={openMobileMenu}
          >
            <i />
            <i />
          </button>
          <div className="ah-lede ah-fade" style={{ transitionDelay: '.6s' }}>
            <p className="ah-role">
              <i />
              Data Scientist
            </p>
            <div className="ah-actions">
              <a className="ah-cta" href="#works">
                View my work <HeroArrow />
              </a>
              <Link className="ah-link" to="/contact/">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
        <aside className="ah-panel" data-panel ref={panelRef}>
          <div className="ah-pbody">
            <p className="ah-intro">
              Hi, I&apos;m <em>Rajesh</em>. I build <em>intelligent machine learning</em> solutions
              and data-driven systems to solve real-world problems.
            </p>
            <ul className="ah-traits">
              <li>ML &amp; Deep Learning</li>
              <li>RAG &amp; Agentic AI</li>
              <li>Python, SQL &amp; Analytics</li>
            </ul>
            <div className="ah-clients ah-cv">
              <p>Résumé</p>
              <a
                className="ah-cv-card"
                href="/assets/Sappa_Rajesh_Resume.pdf"
                download="Sappa_Rajesh_Resume.pdf"
              >
                <span className="ah-cv-tx">
                  <b>Rajesh Sappa</b>
                  <span>Data Scientist</span>
                </span>
                <span className="ah-cv-btn">
                  Download CV <HeroArrow />
                </span>
              </a>
              <a
                className="ah-cv-view"
                href="https://drive.google.com/file/d/1HCD58J2qDDQsybgnD52lj2I8Eu7rtBH_/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
              >
                View PDF · 2 pages
              </a>
            </div>
            <div className="ah-pfoot">
              <div className="ah-avail">
                <p className="ah-label">
                  <i />
                  Open to opportunities
                </p>
                <p className="ah-when">Data Science &amp; AI · Fresher</p>
              </div>
            </div>
          </div>
        </aside>
        <nav className="ah-pnav" aria-label="Main">
          <Link to="/works/">Work</Link>
          <Link to="/about/">About</Link>
          <Link to="/contact/">Contact</Link>
        </nav>
      </section>
    </div>
  );
}
