import { useState } from 'react';

const FAQS = [
  {
    q: 'What roles am I currently looking for?',
    a: 'Full-time entry-level Data Scientist, Machine Learning Engineer, or Gen AI / Agentic AI roles, as well as impactful applied-AI collaborations.',
  },
  {
    q: 'What is my core technical stack?',
    a: 'Python, SQL, NumPy, Pandas, and Scikit-learn for data & ML, CNNs and transfer learning for Deep Learning, plus NLP, RAG pipelines, vector databases, and Agentic AI.',
  },
  {
    q: 'How do I approach a new machine learning problem?',
    a: 'I start with domain understanding and exploratory data analysis, handle missing values and class imbalance, engineer meaningful features, benchmark baselines against ensembles or neural networks, and validate strictly to prevent data leakage.',
  },
  {
    q: 'What kind of Gen AI and RAG systems have I built?',
    a: 'I have built Retrieval-Augmented Generation (RAG) pipelines—such as my E-commerce Refund & Return Policy assistant—using semantic chunking, vector similarity search, and citation-grounded prompting to eliminate hallucinations.',
  },
  {
    q: 'What hands-on industry experience do I have?',
    a: 'I am currently a Data Science with Agentic AI intern at Cyberixa, and previously completed a 6-week Optical Fiber Communication internship at BSNL working on fiber splicing, signal routing, and real-time troubleshooting.',
  },
  {
    q: 'How can we get in touch for interviews or collaborations?',
    a: 'Write to me at chapparajesh64@gmail.com or download my résumé directly from this page—I am happy to walk through any of my projects in detail.',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="faq" aria-labelledby="faq-h">
      <div className="wrap faq-in">
        <div>
          <h2 className="h2" id="faq-h">
            <span className="ln">
              <span>Questions, answered</span>
            </span>
          </h2>
          <div className="faq-card rv">
            <img
              src="/assets/rajesh-desk.jpg"
              alt="Rajesh working on data science"
              loading="lazy"
              style={{ objectPosition: '50% 20%' }}
            />
            <div>
              <p>
                Hiring for a Data Science or AI role, or want to discuss a project? Reach out
                directly.
              </p>
              <a className="tl" href="mailto:chapparajesh64@gmail.com">
                Write to me
              </a>
            </div>
          </div>
        </div>
        <div className="acc" data-acc>
          {FAQS.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div className={`acc-i${isOpen ? ' open' : ''}`} key={i}>
                <button
                  className="acc-b"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  id={`faq-b-${i}`}
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                >
                  {item.q}
                  <span className="pm" aria-hidden="true" />
                </button>
                <div className="acc-p" id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
