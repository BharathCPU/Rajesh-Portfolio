import { Link, useParams } from 'react-router-dom';
import { CASE_STUDIES } from '../data/caseStudies';
import { ALL_PROJECTS } from '../data/projects';
import { DoubleArrow } from '../components/ArrowIcon';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? CASE_STUDIES[slug] : undefined;
  const projectIdx = ALL_PROJECTS.findIndex(p => p.slug === slug);
  const project = projectIdx >= 0 ? ALL_PROJECTS[projectIdx] : undefined;

  if (!study && !project) {
    return (
      <section className="cs-hero" data-hero>
        <div className="wrap">
          <div className="cs-top rv in">
            <Link className="tl" to="/works/">
              All work
            </Link>
          </div>
          <h1 className="cs-h1">
            <span className="ln in">
              <span>Project not found</span>
            </span>
          </h1>
          <p className="lead" style={{ marginTop: 24 }}>
            <Link className="btn acc" to="/works/">
              <span>Browse all 8 projects</span>
              <DoubleArrow />
            </Link>
          </p>
        </div>
      </section>
    );
  }

  if (project) {
    const nextProj = ALL_PROJECTS[(projectIdx + 1) % ALL_PROJECTS.length];
    return (
      <>
        <section className="cs-hero" data-hero aria-labelledby="cs-h">
          <div className="wrap">
            <div className="cs-top rv">
              <Link className="tl" to="/works/">
                All work
              </Link>
              <span className="mono tn">{project.num}</span>
            </div>
            <h1 className="cs-h1" id="cs-h">
              <span className="ln">
                <span>{project.title}</span>
              </span>
            </h1>
            <div className="cs-sub">
              <p className="cs-out rv">{project.summary}</p>
              <p className="mono cs-meta rv">
                {project.categoryLabel}
                <br />
                {project.count} · {project.meta}
              </p>
            </div>
          </div>
          <div className="cs-fig cs-fig--fit" data-cs-fig>
            <div className="cs-fig-in">
              <img src={project.image} alt={project.alt} />
            </div>
          </div>
        </section>

        <section className="cs-facts" aria-label="Project facts">
          <div className="wrap">
            <dl className="cs-dl rv">
              <div className="brief">
                <dt className="mono">Project</dt>
                <dd>
                  {project.title}
                  <span>{project.sub}</span>
                </dd>
              </div>
              <div>
                <dt className="mono">Category</dt>
                <dd>{project.categoryLabel}</dd>
              </div>
              <div>
                <dt className="mono">Result</dt>
                <dd>
                  {project.count}
                  <span>{project.meta}</span>
                </dd>
              </div>
              <div>
                <dt className="mono">Stack</dt>
                <dd>{project.stack.join(' · ')}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="cs-story" aria-label="Technical breakdown">
          <div className="wrap">
            <article className="ch ch-a">
              <h2 className="ch-h">
                <span className="ln">
                  <span>Problem &amp; Objective</span>
                </span>
              </h2>
              <div className="ch-b">
                <p className="ch-st rv">{project.problem}</p>
              </div>
            </article>

            <article className="ch ch-b2">
              <h2 className="ch-h">
                <span className="ln">
                  <span>Data &amp; Feature Engineering</span>
                </span>
              </h2>
              <div className="ch-b">
                <p className="ch-st rv">{project.dataPrep}</p>
              </div>
            </article>

            <article className="ch ch-a">
              <h2 className="ch-h">
                <span className="ln">
                  <span>Model &amp; Architecture</span>
                </span>
              </h2>
              <div className="ch-b">
                <p className="ch-st rv">{project.methodology}</p>
              </div>
              <div className="ch-side rv">
                <ul className="ch-tags">
                  {project.stack.map(t => (
                    <li key={t}>
                      <Link to="/works/">{t}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="ch ch-b2">
              <h2 className="ch-h">
                <span className="ln">
                  <span>Key Implementation Highlights</span>
                </span>
              </h2>
              <div className="ch-b">
                <ul className="cs-bullets rv">
                  {project.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section className="cs-res" aria-labelledby="res-h">
          <div className="wrap cs-res-in">
            <div className="cs-big">
              <b className="tn">{project.count}</b>
              <span className="mono">{project.meta}</span>
            </div>
            <div className="cs-res-tx">
              <h2 className="h2" id="res-h">
                <span className="ln">
                  <span>Evaluation &amp; Outcome</span>
                </span>
              </h2>
              <p className="rv">{project.resultNote}</p>
            </div>
          </div>
        </section>

        <section className="cs-nx-wrap" aria-label="Next project">
          <div className="wrap">
            <Link className="cs-next" to={`/works/${nextProj.slug}/`} data-cur="Next">
              <span className="mono">Next project</span>
              <h3>{nextProj.title}</h3>
              <DoubleArrow />
            </Link>
          </div>
        </section>
      </>
    );
  }

  // Fallback for legacy study slugs if visited directly
  return (
    <section className="cs-hero" data-hero aria-labelledby="cs-h">
      <div className="wrap">
        <div className="cs-top rv">
          <Link className="tl" to="/works/">
            All work
          </Link>
          <span className="mono tn">{study!.index}</span>
        </div>
        <h1 className="cs-h1" id="cs-h">
          <span className="ln">
            <span>{study!.title}</span>
          </span>
        </h1>
        <div className="cs-sub">
          <p className="cs-out rv">{study!.summary}</p>
        </div>
      </div>
    </section>
  );
}
