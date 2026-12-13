import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const curRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState<'default' | 'link' | 'lab'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    let tx = -100, ty = -100, cx = -100, cy = -100;
    let raf = 0;

    const tick = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      if (curRef.current) {
        curRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const curEl = target?.closest('[data-cur]') as HTMLElement | null;
      if (curEl) {
        const txt = curEl.getAttribute('data-cur') || '';
        setLabel(txt);
        setMode('lab');
        return;
      }
      const interactive = target?.closest('a, button, summary, label.chip, [role="button"]');
      if (interactive) {
        setLabel('');
        setMode('link');
        return;
      }
      setLabel('');
      setMode('default');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const cls = [
    'cur',
    visible ? 'on' : '',
    mode === 'link' ? 'link' : '',
    mode === 'lab' ? 'lab' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={curRef} className={cls} aria-hidden="true">
      <span>{label}</span>
    </div>
  );
}
