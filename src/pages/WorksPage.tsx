import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_PROJECTS } from '../data/projects';
import { DoubleArrow } from '../components/ArrowIcon';

const FILTERS = [
  { id: 'all', label: 'All', count: 8 },
  { id: 'ml', label: 'Machine Learning', count: 5 },
  { id: 'dl', label: 'Deep Learning', count: 2 },
  { id: 'rag', label: 'RAG · Gen AI', count: 1 },
];

export function WorksPage() {
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const wfRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return ALL_PROJECTS;
    return ALL_PROJECTS.filter(p => p.tags.split(/\s+/).includes(filter));
  }, [filter]);

  useEffect(() => {
    const wf = wfRef.current;
    const ind = indRef.current;
    if (!wf || !ind) return;
    const activeBtn = wf.querySelector<HTMLButtonElement>(`button[data-f="${filter}"]`);
    if (!activeBtn) return;
    ind.style.width = activeBtn.offsetWidth + 'px';
    ind.style.height = activeBtn.offsetHeight + 'px';
    ind.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
  }, [filter]);

  return (
    <>
      <section className="wx-hero" data-hero aria-labelledby="wx-h">
        <div className="wrap wx-hero-in">
          <h1 className="wx-h1" id="wx-h">
            <span className="ln">
              <span>
                Work
                <sup className="tn" aria-live="polite">
                  <span className="sr">Showing </span>(<span data-count>{filtered.length}</span>)
                  <span className="sr"> projects</span>
                </sup>
              </span>
            </span>
          </h1>
          <div className="wx-intro rv">
            <p className="lead">
              End-to-end machine learning, deep learning, and retrieval-augmented AI projects—each
              documented with problem framing, feature engineering, modeling approach, and
              evaluation metrics.
            </p>
            <Link className="tl" to="/contact/">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <section className="wx" aria-label="Projects" data-wx>
        <div className="wrap">
          <div className="wx-bar rv">
            <div className="wf-scroll">
              <div className="wf" role="group" aria-label="Filter projects by focus" ref={wfRef}>
                <span className="wf-ind" aria-hidden="true" ref={indRef} />
                <div className="wf-row">
                  <span className="mono wf-lab">Focus</span>
                  {FILTERS.map(f => (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={filter === f.id}
                      data-f={f.id}
                      onClick={() => setFilter(f.id)}
                    >
                      {f.label}
                      <sup className="tn">{f.count}</sup>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="wv" role="group" aria-label="View mode">
              <button
                type="button"
                aria-pressed={view === 'grid'}
                onClick={() => setView('grid')}
              >
                Grid
              </button>
              <button
                type="button"
                aria-pressed={view === 'list'}
                onClick={() => setView('list')}
              >
                List
              </button>
            </div>
          </div>

          {view === 'grid' ? (
            <div className="wx-detail-grid">
              {filtered.map(p => (
                <article key={p.slug} className="wx-detail-card">
                  <Link
                    to={`/works/${p.slug}/`}
                    className="wx-detail-img"
                    data-cur="Read breakdown"
                  >
                    <img src={p.image} alt={p.alt} loading="lazy" />
                  </Link>
                  <div className="wx-detail-body">
                    <div className="wx-detail-top mono tn">
                      <span>{p.num}</span>
                      <span>{p.categoryLabel}</span>
                    </div>
                    <div className="wx-detail-head">
                      <div>
                        <h2>{p.title}</h2>
                        <p className="mono wx-detail-sub">{p.sub}</p>
                      </div>
                      <div className="wx-detail-metric">
                        <b className="tn">{p.count}</b>
                        <span className="mono">{p.meta}</span>
                      </div>
                    </div>
                    <p className="wx-detail-sum">{p.summary}</p>
                    <dl className="wx-detail-specs">
                      <div>
                        <dt className="mono">Data &amp; Prep</dt>
                        <dd>{p.dataPrep}</dd>
                      </div>
                      <div>
                        <dt className="mono">Approach</dt>
                        <dd>{p.methodology}</dd>
                      </div>
                    </dl>
                    <div className="wx-detail-foot">
                      <ul className="wkc-tags" style={{ marginTop: 0 }}>
                        {p.stack.map(t => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <Link className="btn sm" to={`/works/${p.slug}/`}>
                        <span>Full breakdown</span>
                        <DoubleArrow />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="wl" data-wl>
              {filtered.map((p, idx) => (
                <Link key={p.slug} className="wl-r" to={`/works/${p.slug}/`} data-tags={p.tags}>
                  <span className="mono tn wl-n">{String(idx + 1).padStart(2, '0')}</span>
                  <b className="wl-t">{p.title}</b>
                  <span className="mono wl-p">{p.platform}</span>
                  <span className="wl-m">
                    <b className="tn">{p.count}</b> {p.meta}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
