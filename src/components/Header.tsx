import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DoubleArrow } from './ArrowIcon';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Toggle body classes for mobile nav
  useEffect(() => {
    document.body.classList.toggle('mn-open', mobileOpen);
    document.documentElement.classList.toggle('mn-open', mobileOpen);
    return () => {
      document.body.classList.remove('mn-open');
      document.documentElement.classList.remove('mn-open');
    };
  }, [mobileOpen]);

  // Close drawer on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <>
      <a className="sr" href="#main">
        Skip to content
      </a>
      <header className="hd" id="hd">
        <div className="wrap hd-in">
          <span className="logo-slot" aria-hidden="true" />
          <div className="hd-meta">
            <span className="small">
              <span className="live" />
              <b>Open to Data Science &amp; AI roles</b>
              <br />
              <a href="mailto:chapparajesh64@gmail.com">chapparajesh64@gmail.com</a>
            </span>
            <span className="small">
              <b>Data Scientist</b>
              <br />
              ML, Deep Learning &amp; Gen AI
            </span>
          </div>
          <nav className="nav" aria-label="Main">
            <Link to="/works/">Works</Link>
            <Link to="/about/">About</Link>
            <Link to="/contact/">Contact</Link>
          </nav>
          <Link className="btn acc sm" to="/contact/">
            <span>Get in touch</span>
            <DoubleArrow />
          </Link>
          <button
            className="burger"
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mnav"
            onClick={() => setMobileOpen(o => !o)}
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            <i />
          </button>
        </div>
      </header>

      <div className="logo-bar" id="logo-bar">
        <div className="wrap">
          <Link className="logo" to="/" aria-label="Rajesh, home">
            Rajesh
          </Link>
        </div>
      </div>

      <div className={`mnav${mobileOpen ? ' open' : ''}`} id="mnav" aria-hidden={!mobileOpen}>
        <nav className="mn-list" aria-label="Menu">
          <Link className="mn-l" style={{ '--i': 0 } as React.CSSProperties} to="/works/">
            <span className="mn-t">
              <span>Works</span>
            </span>
            <sup className="tn">8</sup>
          </Link>
          <Link className="mn-l" style={{ '--i': 1 } as React.CSSProperties} to="/about/">
            <span className="mn-t">
              <span>About</span>
            </span>
          </Link>
          <Link className="mn-l" style={{ '--i': 2 } as React.CSSProperties} to="/contact/">
            <span className="mn-t">
              <span>Contact</span>
            </span>
          </Link>
        </nav>
        <div className="mn-foot">
          <Link className="btn acc" to="/contact/">
            <span>Get in touch</span>
            <DoubleArrow />
          </Link>
          <div className="mn-meta">
            <div>
              <span className="mono">Focus</span>
              <p>
                Data Science, ML
                <br />
                &amp; Agentic AI
              </p>
            </div>
            <div>
              <span className="mono">Say hello</span>
              <p>
                <a href="mailto:chapparajesh64@gmail.com">chapparajesh64@gmail.com</a>
              </p>
            </div>
          </div>
          <p className="mn-bk">
            <span className="live" />
            Open to Data Science &amp; AI roles
          </p>
        </div>
      </div>
    </>
  );
}
