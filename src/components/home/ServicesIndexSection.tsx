import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const SERVICES = [
  {
    num: '01',
    title: 'Web design',
    desc: 'Custom websites designed from a blank page for clarity, structure and intent.',
    to: '/services/#websites',
    img: '/wp-content/themes/ashish/assets/img/sv-p-websites.webp',
  },
  {
    num: '02',
    title: 'Development',
    desc: 'Pixel-perfect builds that load fast and launch with a CMS you can run yourself.',
    to: '/services/#redesign',
    img: '/wp-content/themes/ashish/assets/img/sv-p-redesign.webp',
  },
  {
    num: '03',
    title: 'UI/UX',
    desc: 'Structure, wireframes and flows grounded in how your visitors actually behave.',
    to: '/services/#brand-motion',
    img: '/wp-content/themes/ashish/assets/img/sv-p-brand-motion.webp',
  },
  {
    num: '04',
    title: 'E-commerce',
    desc: 'Stores that sell the product properly, from product pages to checkout.',
    to: '/services/#ecommerce',
    img: '/wp-content/themes/ashish/assets/img/sv-p-ecommerce.webp',
  },
  {
    num: '05',
    title: 'Care & support',
    desc: 'Updates, speed and technical support after launch, for as long as you need.',
    to: '/services/#care',
    img: '/wp-content/themes/ashish/assets/img/sv-p-care.webp',
  },
];

export function ServicesIndexSection() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [hovered, setHovered] = useState(false);
  const ixRef = useRef<HTMLDivElement>(null);
  const hlRef = useRef<HTMLSpanElement>(null);

  const activate = (idx: number) => {
    if (idx !== active) {
      setPrev(active);
      setActive(idx);
    }
    const ix = ixRef.current;
    const hl = hlRef.current;
    if (!ix || !hl) return;
    const row = ix.querySelectorAll<HTMLElement>('.ix-r')[idx];
    if (!row) return;
    gsap.to(hl, {
      y: row.offsetTop,
      height: row.offsetHeight,
      opacity: 1,
      duration: hovered ? 0.55 : 0.01,
      ease: 'expo.out',
      overwrite: true,
    });
    if (!hovered) {
      gsap.fromTo(hl, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
    }
    setHovered(true);
  };

  const leave = () => {
    setHovered(false);
    if (hlRef.current) {
      gsap.to(hlRef.current, { opacity: 0, duration: 0.4, ease: 'power2.out', overwrite: true });
    }
  };

  useEffect(() => {
    const onResize = () => {
      if (!hovered || !ixRef.current || !hlRef.current) return;
      const row = ixRef.current.querySelectorAll<HTMLElement>('.ix-r')[active];
      if (row) gsap.set(hlRef.current, { y: row.offsetTop, height: row.offsetHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [hovered, active]);

  return (
    <section className="svc" id="services" aria-labelledby="svc-h">
      <div className="wrap">
        <div className="shead">
          <h2 className="h2" id="svc-h">
            <span className="ln">
              <span>Five things I do well</span>
            </span>
          </h2>
          <div className="r rv">
            <p>One person from the first call to launch day and after: design, build and support.</p>
            <Link className="tl" to="/services/">
              All services
            </Link>
          </div>
        </div>
        <div className="ix-wrap">
          <div className="ix" data-ix ref={ixRef} onPointerLeave={leave}>
            <span className="ix-hl" aria-hidden="true" ref={hlRef} />
            {SERVICES.map((s, i) => (
              <Link
                key={s.num}
                className={`ix-r${hovered && active === i ? ' act' : ''}`}
                to={s.to}
                data-i={i}
                onPointerEnter={() => window.innerWidth > 900 && activate(i)}
                onFocus={() => activate(i)}
              >
                <span className="k tn">{s.num}</span>
                <img className="th" src={s.img} alt="" loading="lazy" />
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </Link>
            ))}
          </div>
          <div className="dock" aria-hidden="true">
            {SERVICES.map((s, i) => (
              <img
                key={s.num}
                src={s.img}
                alt=""
                loading="lazy"
                className={active === i ? 'on' : prev === i ? 'was' : ''}
              />
            ))}
            <span className="mono" data-dock-n>
              {String(active + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
