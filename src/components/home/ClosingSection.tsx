import { useState } from 'react';
import { DoubleArrow } from '../ArrowIcon';

export function ClosingSection() {
  const [grin, setGrin] = useState(false);

  return (
    <section className="closing" aria-labelledby="cta-h">
      <div className="wrap">
        <div className="cl-t" style={{ position: 'relative', overflow: 'hidden' }}>
          <svg
            className="cl-pattern"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 0,
              WebkitMaskImage:
                'radial-gradient(ellipse 72% 80% at 62% 68%, #000 22%, transparent 86%)',
              maskImage:
                'radial-gradient(ellipse 72% 80% at 62% 68%, #000 22%, transparent 86%)',
            }}
          >
            <defs>
              <pattern id="cl-step-grid" width="56" height="56" patternUnits="userSpaceOnUse">
                <path
                  d="M0 14h14v14h14v14h14v14M28 0h14v14h14M0 42h14v14"
                  fill="none"
                  stroke="#ff4d1f"
                  strokeOpacity="0.42"
                  strokeWidth="1.25"
                />
                <path
                  d="M56 14H42v14H28v14H14v14M28 0H14v14H0M56 42H42v14"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.14"
                  strokeWidth="1.25"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cl-step-grid)" />
          </svg>
          <h2 className="h2" id="cta-h" style={{ position: 'relative', zIndex: 1 }}>
            <span className="ln">
              <span>Your next AI</span>
            </span>{' '}
            <span className="ln">
              <span>solution starts with</span>
            </span>{' '}
            <span className="ln">
              <span>
                <em>one short email.</em>
              </span>
            </span>
          </h2>
          <div className="row" style={{ position: 'relative', zIndex: 1 }}>
            <a
              className="btn acc"
              href="mailto:chapparajesh64@gmail.com"
              onPointerEnter={e => {
                if (e.pointerType === 'mouse' || e.pointerType === 'pen') setGrin(true);
              }}
              onPointerLeave={e => {
                if (e.pointerType === 'mouse' || e.pointerType === 'pen') setGrin(false);
              }}
              onFocus={() => setGrin(true)}
              onBlur={() => setGrin(false)}
              onPointerDown={e => {
                if (e.pointerType === 'touch') setGrin(true);
              }}
            >
              <span>Write to me</span>
              <DoubleArrow />
            </a>
            <span className="mono">
              <span className="live" />
              <b style={{ color: '#fff' }}>Open to Data Science &amp; AI roles</b>
              <br />
              chapparajesh64@gmail.com
            </span>
          </div>
        </div>
        <div className={`cl-i${grin ? ' is-grin' : ''}`} data-grin>
          <img
            src="/assets/rajesh-face.jpg"
            alt="Portrait of Rajesh on a warm orange backdrop"
            loading="lazy"
            width={1100}
            height={1100}
          />
          <img
            className="cl-grin"
            src="/assets/rajesh-grin.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={1100}
            height={1100}
          />
        </div>
      </div>
    </section>
  );
}
