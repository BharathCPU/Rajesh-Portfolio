import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DoubleArrow } from '../components/ArrowIcon';

const SERVICE_BLOCKS = [
  {
    id: 'websites',
    proj: 'Orvel',
    num: '01 / 05',
    title: 'Web design',
    desc: 'A website designed from a blank page around what your visitors need to find, read and do.',
    timing: 'Weeks 2 to 3 of a typical project',
    builtOn: 'Figma, then the platform that suits you',
    img: '/wp-content/themes/ashish/assets/img/sv-p-websites.webp',
    sqImg: '/wp-content/themes/ashish/assets/img/sv-p-websites-sq.webp',
    inc: [
      'Sitemap and page structure',
      'Mobile-first layouts for every page',
      'Type, colour and component system',
      'Motion and interaction design',
      'Every state designed: hover, empty, error',
      'Reviewed with you in the browser',
    ],
    cta: 'Ask about web design',
  },
  {
    id: 'redesign',
    proj: 'Forma',
    num: '02 / 05',
    title: 'Development',
    desc: 'Pixel-perfect builds that load fast, work on every screen and launch with a CMS you can run yourself.',
    timing: 'Weeks 3 to 5 of a typical project',
    builtOn: 'Wix Studio, Astro, WordPress, Framer, Next.js',
    img: '/wp-content/themes/ashish/assets/img/sv-p-redesign.webp',
    sqImg: '/wp-content/themes/ashish/assets/img/sv-p-redesign-sq.webp',
    inc: [
      'Responsive build from the approved design',
      'A CMS for the content you update',
      'Forms, booking and integrations',
      'Speed and accessibility checks',
      'Titles, meta and sitemap for search',
      'Domain, hosting and launch',
    ],
    cta: 'Ask about development',
  },
  {
    id: 'brand-motion',
    proj: 'Samay',
    num: '03 / 05',
    title: 'UI/UX',
    desc: 'Structure, wireframes and flows grounded in how your visitors actually behave.',
    timing: 'Week 1, before any design',
    builtOn: 'Figma',
    img: '/wp-content/themes/ashish/assets/img/sv-p-brand-motion.webp',
    sqImg: '/wp-content/themes/ashish/assets/img/sv-p-brand-motion-sq.webp',
    inc: [
      'Goals, audience and content review',
      'Navigation and page hierarchy',
      'User flows for the key journeys',
      'Wireframes for the main pages',
      'Clickable prototypes',
      'Reviews of an existing site',
    ],
    cta: 'Ask about UI/UX',
  },
  {
    id: 'ecommerce',
    proj: 'Meridian',
    num: '04 / 05',
    title: 'E-commerce',
    desc: 'Stores that sell the product properly, from product pages to checkout.',
    timing: 'Scoped in the first week',
    builtOn: 'Wix Studio, WordPress and WooCommerce',
    img: '/wp-content/themes/ashish/assets/img/sv-p-ecommerce.webp',
    sqImg: '/wp-content/themes/ashish/assets/img/sv-p-ecommerce-sq.webp',
    inc: [
      'Collection and product pages',
      'Filtering and search',
      'Cart and checkout flow',
      'Payment integration',
      'Custom product layouts',
      'Products managed from the CMS',
    ],
    cta: 'Ask about e-commerce',
  },
  {
    id: 'care',
    proj: 'Aveline Dental',
    num: '05 / 05',
    title: 'Care & support',
    desc: 'Updates, speed and technical support after launch, for as long as you need.',
    timing: 'Monthly, after launch',
    builtOn: 'Every platform I build on',
    img: '/wp-content/themes/ashish/assets/img/sv-p-care.webp',
    sqImg: '/wp-content/themes/ashish/assets/img/sv-p-care-sq.webp',
    inc: [
      'Content and page updates',
      'Platform and plugin updates',
      'Speed and uptime checks',
      'New sections as the business grows',
      'Fixes when something breaks',
      'Support by email or WhatsApp',
    ],
    cta: 'Ask about care & support',
  },
];

const PLATFORMS = [
  {
    name: 'Framer',
    tags: 'marketing',
    desc: 'Design-led marketing sites the team updates visually.',
    count: '14 in the portfolio',
  },
  {
    name: 'Wix Studio',
    tags: 'marketing store',
    desc: 'Teams who want to edit everything visually, with hosting included.',
    count: '13 in the portfolio',
  },
  {
    name: 'Astro',
    tags: 'marketing custom',
    desc: 'Very fast custom sites, with content in a CMS or in the code.',
    count: '6 in the portfolio',
  },
  {
    name: 'WordPress',
    tags: 'marketing store',
    desc: 'Content-heavy sites and WooCommerce stores, with a familiar editor.',
    count: '5 in the portfolio',
  },
  {
    name: 'Shopify',
    tags: 'store',
    desc: 'Online stores with payments, apps and an admin your team can run.',
    count: '3 in the portfolio',
  },
  {
    name: 'Custom code',
    tags: 'custom',
    desc: 'One-off interactions and sites that need full control.',
    count: '3 in the portfolio',
  },
  {
    name: 'Next.js',
    tags: 'custom store',
    desc: 'Web apps and large sites with dynamic data.',
    count: '1 in the portfolio',
  },
];

export function ServicesPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [platFilter, setPlatFilter] = useState('all');
  const togRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLElement>('.sv-b'));
    if (!blocks.length) return;
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.i || 0);
            setActiveIdx(idx);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    );
    blocks.forEach(b => io.observe(b));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const tog = togRef.current;
    const ind = indRef.current;
    if (!tog || !ind) return;
    const btn = tog.querySelector<HTMLButtonElement>(`button[data-f="${platFilter}"]`);
    if (!btn) return;
    ind.style.width = btn.offsetWidth + 'px';
    ind.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
  }, [platFilter]);

  return (
    <>
      <section className="sv-hero" data-hero aria-labelledby="sv-h">
        <div className="wrap">
          <div className="sv-top">
            <h1 className="sv-h1" id="sv-h">
              <span className="ln">
                <span>Five services,</span>
              </span>{' '}
              <span className="ln">
                <span>one person.</span>
              </span>
            </h1>
            <div className="sv-lead rv">
              <p className="lead">
                Design, build and care for websites and online stores. The person on your first call
                is the one who designs your site, builds it and looks after it once it&apos;s live.
              </p>
              <Link className="btn acc" to="/contact/">
                <span>Start a project</span>
                <DoubleArrow />
              </Link>
            </div>
          </div>
          <nav className="sv-toc rv" aria-label="Services on this page">
            {SERVICE_BLOCKS.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} data-toc={i}>
                <span className="mono tn">{String(i + 1).padStart(2, '0')}</span>
                <b>{s.title}</b>
                <span className="mono">{s.timing.split(' of')[0]}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="sv-split" aria-label="Services" data-split>
        <div className="wrap sv-grid">
          <div className="sv-media" aria-hidden="true">
            {SERVICE_BLOCKS.map((s, i) => (
              <img
                key={s.id}
                src={s.img}
                alt=""
                className={activeIdx === i ? 'on' : ''}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            ))}
            <div className="sv-rail">
              {SERVICE_BLOCKS.map((s, i) => (
                <span key={s.id} className={activeIdx === i ? 'on' : ''}>
                  <i />
                </span>
              ))}
            </div>
            <span className="sv-tag mono tn" data-sv-tag>
              {SERVICE_BLOCKS[activeIdx].num} · {SERVICE_BLOCKS[activeIdx].proj}
            </span>
          </div>
          <div className="sv-blocks">
            {SERVICE_BLOCKS.map((s, i) => (
              <article className="sv-b" id={s.id} data-i={i} data-proj={s.proj} key={s.id}>
                <div className="sv-im">
                  <img src={s.sqImg} alt={`${s.proj}: ${s.title} project`} loading="lazy" />
                </div>
                <span className="mono tn">{s.num}</span>
                <h2 className="sv-n">{s.title}</h2>
                <p className="sv-p">{s.desc}</p>
                <dl className="sv-facts">
                  <div>
                    <dt className="mono">Timing</dt>
                    <dd className="sm">{s.timing}</dd>
                  </div>
                  <div>
                    <dt className="mono">Built on</dt>
                    <dd className="sm">{s.builtOn}</dd>
                  </div>
                </dl>
                <ul className="sv-inc">
                  {s.inc.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="sv-act">
                  <Link className="btn sm" to="/contact/">
                    <span>{s.cta}</span>
                    <DoubleArrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="plat" aria-labelledby="pf-h" data-plat>
        <div className="wrap">
          <div className="shead">
            <h2 className="h2" id="pf-h">
              <span className="ln">
                <span>Built on what you can run</span>
              </span>
            </h2>
            <div className="r rv">
              <p>I pick the platform for the people who will edit the site every week.</p>
              <div className="tog" role="group" aria-label="What the site needs to do" ref={togRef}>
                <span className="ind" ref={indRef} />
                {[
                  ['all', 'All'],
                  ['marketing', 'Marketing site'],
                  ['store', 'Online store'],
                  ['custom', 'Custom'],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={platFilter === id}
                    data-f={id}
                    onClick={() => setPlatFilter(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <ul className="pf-list" role="list">
            {PLATFORMS.map(p => {
              const dim = platFilter !== 'all' && !p.tags.split(' ').includes(platFilter);
              return (
                <li className={`pf${dim ? ' dim' : ''}`} data-for={p.tags} key={p.name}>
                  <b>{p.name}</b>
                  <p>{p.desc}</p>
                  <span className="mono tn">{p.count}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="sv-steps" aria-labelledby="stp-h">
        <div className="wrap">
          <div className="shead">
            <h2 className="h2" id="stp-h">
              <span className="ln">
                <span>How a project runs</span>
              </span>
            </h2>
            <div className="r rv">
              <p>A typical website takes two to six weeks, depending on pages and features.</p>
            </div>
          </div>
          <ol className="stp">
            <li className="rv">
              <span className="mono tn">01 · Week 1</span>
              <h3>Discover</h3>
              <p>Clear goals, your audience and your brand voice, set down before a single pixel moves.</p>
            </li>
            <li className="rv">
              <span className="mono tn">02 · Weeks 2 to 3</span>
              <h3>Design</h3>
              <p>Every layout mobile first, every page and state, reviewed with you in the browser.</p>
            </li>
            <li className="rv">
              <span className="mono tn">03 · Weeks 3 to 5</span>
              <h3>Build</h3>
              <p>Pixel-perfect and fast, on the platform that suits you, with a CMS you can update.</p>
            </li>
            <li className="rv">
              <span className="mono tn">04 · Week 6</span>
              <h3>Launch &amp; grow</h3>
              <p>A calm launch day, then updates and support so the site keeps up as you grow.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="sv-cta" aria-labelledby="svc-h">
        <div className="wrap">
          <div className="svc-in">
            <div className="svc-l">
              <h2 className="h2" id="svc-h">
                <span className="ln">
                  <span>A clear quote,</span>
                </span>{' '}
                <span className="ln">
                  <span>
                    <em>agreed up front.</em>
                  </span>
                </span>
              </h2>
              <div className="svc-row">
                <Link className="btn acc" to="/contact/">
                  <span>Tell me about your project</span>
                  <DoubleArrow />
                </Link>
                <a className="tl" href="mailto:chapparajesh64@gmail.com">
                  chapparajesh64@gmail.com
                </a>
              </div>
            </div>
            <ul className="svc-prices" role="list">
              <li className="svc-faq">
                <span>How involved do I need to be during the project?</span>
                <small>
                  You only need to share your content, preferences and feedback at important stages.
                  I handle the complete design, development, testing and launch.
                </small>
              </li>
              <li className="svc-faq">
                <span>How long does it take to build a website?</span>
                <small>
                  Most websites are completed within 2 to 6 weeks, depending on the number of
                  pages, design direction and required features.
                </small>
              </li>
              <li className="svc-faq">
                <span>Do you provide support after launch?</span>
                <small>
                  Yes. I offer post-launch maintenance, content updates and technical support so your
                  website keeps performing well.
                </small>
              </li>
              <li className="svc-faq">
                <span>Do you build responsive and e-commerce websites?</span>
                <small>
                  Absolutely. Every site I build is fully responsive, and I also develop complete
                  stores with payment integration and custom product layouts.
                </small>
              </li>
              <li className="svc-note small">
                <span className="live" />
                Available for projects from December.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
