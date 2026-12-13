import { useEffect, useState } from 'react';

export function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [hiding, setHiding] = useState(false);
  const [removed, setRemoved] = useState(() => {
    try {
      return (
        Boolean(sessionStorage.getItem('vl')) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (removed) {
      document.documentElement.classList.remove('ld');
      onDone();
      return;
    }

    document.documentElement.classList.add('ld');
    let start: number | null = null;
    const duration = 1100;
    let raf = 0;

    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setHiding(true);
          try {
            sessionStorage.setItem('vl', '1');
          } catch {}
          setTimeout(() => {
            document.documentElement.classList.remove('ld');
            setRemoved(true);
            onDone();
          }, 550);
        }, 180);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [removed, onDone]);

  if (removed) return null;

  return (
    <div
      className="ldr"
      aria-hidden="true"
      style={{
        transform: hiding ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 0.65s cubic-bezier(.16,1,.3,1)',
      }}
    >
      <div className="ldr-top mono">
        <span className="ldr-w">
          <i />
          <b>DESIGN</b>
        </span>
        <span className="ldr-n tn">{String(count).padStart(3, '0')}</span>
      </div>
      <div className="ldr-bot">
        <div className="ldr-bar">
          <i style={{ transform: `scaleX(${count / 100})`, transformOrigin: 'left' }} />
        </div>
        <div className="ldr-word">
          {'Rajesh'.split('').map((ch, idx) => (
            <span
              key={idx}
              style={{
                transform: count > 10 ? 'translateY(0)' : 'translateY(110%)',
                transition: `transform 0.7s cubic-bezier(.16,1,.3,1) ${idx * 45}ms`,
              }}
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
