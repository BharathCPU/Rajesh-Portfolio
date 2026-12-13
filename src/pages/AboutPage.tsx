import { Link } from 'react-router-dom';
import { DoubleArrow } from '../components/ArrowIcon';

export function AboutPage() {
  return (
    <>
      <section className="ab-hero" data-hero aria-labelledby="ab-h">
        <div className="wrap">
          <div className="ab-top">
            <h1 className="ab-h1" id="ab-h">
              <span className="ln">
                <span>I explore data,</span>
              </span>{' '}
              <span className="ln">
                <span>then I build AI.</span>
              </span>
            </h1>
            <div className="ab-lead rv">
              <p className="lead">
                I&apos;m Rajesh Sappa, a Data Scientist and B.Tech student at Raghu Institute of
                Technology (2022–2026). I turn messy real-world data into machine learning models,
                deep learning classifiers, and grounded RAG &amp; Agentic AI systems.
              </p>
              <Link className="btn acc" to="/contact/">
                <span>Get in touch</span>
                <DoubleArrow />
              </Link>
            </div>
          </div>
          <div className="ab-stage">
            <p className="ab-cap mono">
              <b>Rajesh Sappa</b>
              <br />
              Data Scientist
              <br />
              B.Tech (2022–2026) · 7.84 CGPA
              <br />
              <br />8 ML &amp; AI projects
              <br />
              10 core tools &amp; frameworks
            </p>
            <div className="ab-frame" data-ab-frame>
              <img
                src="/assets/ab-rajesh-desk.jpg"
                alt="Rajesh working on machine learning models at his desk"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ab-story" aria-labelledby="st-h">
        <div className="wrap ab-story-in">
          <h2 className="h2" id="st-h">
            <span className="ln">
              <span>From raw data</span>
            </span>{' '}
            <span className="ln">
              <span>to real-world AI</span>
            </span>
          </h2>
          <div className="ab-story-tx">
            <p className="lead rv">
              Currently interning as a Data Science with Agentic AI intern at Cyberixa, building
              data-driven workflows and autonomous AI pipelines.
            </p>
            <p className="rv">
              Previously, I completed a 6-week Optical Fiber Communication internship at Bharat
              Sanchar Nigam Limited (BSNL), gaining hands-on experience in fiber optic systems,
              splicing, signal routing, and real-time troubleshooting.
            </p>
            <p className="rv">
              Across 8 end-to-end projects—from pulsar signal classification (97.79%) and used car
              valuation (92.89%) to CNN transfer learning and E-commerce Refund &amp; Return RAG—I
              focus on clean feature engineering, leak-free validation, and explainable results.
            </p>
            <ul className="ab-plats rv">
              <li>
                <b>Python</b>
                <span className="mono tn">01</span>
              </li>
              <li>
                <b>SQL</b>
                <span className="mono tn">02</span>
              </li>
              <li>
                <b>NumPy &amp; Pandas</b>
                <span className="mono tn">03</span>
              </li>
              <li>
                <b>Machine Learning</b>
                <span className="mono tn">04</span>
              </li>
              <li>
                <b>Deep Learning</b>
                <span className="mono tn">05</span>
              </li>
              <li>
                <b>NLP &amp; Gen AI</b>
                <span className="mono tn">06</span>
              </li>
              <li>
                <b>RAG &amp; Agentic AI</b>
                <span className="mono tn">07</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="prn" aria-labelledby="prn-h">
        <div className="wrap">
          <div className="shead">
            <h2 className="h2" id="prn-h">
              <span className="ln">
                <span>What I hold to</span>
              </span>
            </h2>
            <div className="r rv">
              <p>Four principles every ML and AI pipeline has to satisfy before it ships.</p>
            </div>
          </div>
          <ol className="pr-list">
            {[
              {
                k: '01 / 04',
                words: ['Domain.', 'Context', 'comes', 'before', 'code.'],
                desc: 'Understanding the problem, constraints, and success metric before choosing an algorithm.',
              },
              {
                k: '02 / 04',
                words: ['Clean Data.', 'Signal', 'over', 'noise.'],
                desc: 'Careful handling of missing values, outliers, class imbalance, and feature engineering.',
              },
              {
                k: '03 / 04',
                words: ['Validation.', 'Honest', 'metrics', 'always.'],
                desc: 'Strict train-test isolation, cross-validation, and precision-recall checks to avoid leakage.',
              },
              {
                k: '04 / 04',
                words: ['Grounding.', 'Verifiable,', 'reliable', 'AI.'],
                desc: 'Citation-backed RAG retrieval and guardrails so LLM outputs stay factual and auditable.',
              },
            ].map(item => (
              <li className="pr rv" data-pr key={item.k}>
                <span className="mono tn pr-k">{item.k}</span>
                <p className="pr-s">
                  {item.words.map((w, wi) => (
                    <span className="w" key={wi}>
                      {w}{' '}
                    </span>
                  ))}
                </p>
                <p className="pr-d">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ab-shots" aria-labelledby="sh-h">
        <div className="wrap">
          <div className="shead">
            <h2 className="h2" id="sh-h">
              <span className="ln">
                <span>Behind the work</span>
              </span>
            </h2>
            <div className="r rv">
              <p>Domain framing on paper, Python experiments in the notebook, evaluation in metrics.</p>
              <Link className="tl" to="/works/">
                See all 8 projects
              </Link>
            </div>
          </div>
          <div className="ab-shots-g">
            <figure className="rv">
              <div className="ph">
                <img
                  src="/assets/ab-rajesh-sketch.jpg"
                  alt="Sketching RAG and neural network architectures on paper"
                  loading="lazy"
                  style={{ objectPosition: '50% 20%' }}
                />
              </div>
              <figcaption className="mono">
                RAG &amp; neural architecture on paper before writing code
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="ph">
                <img
                  src="/assets/ab-ds-metrics.jpg"
                  alt="Confusion matrix, ROC curve, and RAG retrieval metrics on laptop"
                  loading="lazy"
                />
              </div>
              <figcaption className="mono">
                Confusion matrices, ROC curves, and retrieval checks
              </figcaption>
            </figure>
            <figure className="rv">
              <div className="ph">
                <img
                  src="/assets/rajesh-desk.jpg"
                  alt="Rajesh analyzing datasets and model performance"
                  loading="lazy"
                  style={{ objectPosition: '50% 18%' }}
                />
              </div>
              <figcaption className="mono">
                Iterating on features, baselines, and validation scores
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="closing" aria-labelledby="cta-h">
        <div className="wrap">
          <div className="cl-t">
            <h2 className="h2" id="cta-h">
              <span className="ln">
                <span>Tell me about</span>
              </span>{' '}
              <span className="ln">
                <span>the AI system</span>
              </span>{' '}
              <span className="ln">
                <span>
                  <em>you need.</em>
                </span>
              </span>
            </h2>
            <div className="row">
              <Link className="btn acc" to="/contact/">
                <span>Get in touch</span>
                <DoubleArrow />
              </Link>
              <span className="mono">
                <span className="live" />
                <b style={{ color: '#fff' }}>Available for Data Science &amp; AI roles</b>
                <br />
                chapparajesh64@gmail.com
              </span>
            </div>
          </div>
          <div className="cl-i">
            <img
              src="/assets/rajesh-about-real.jpg"
              alt="Rajesh Sappa"
              loading="lazy"
              style={{ objectPosition: '50% 45%' }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
