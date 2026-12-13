import { useState } from 'react';
import { DoubleArrow } from '../components/ArrowIcon';

const SERVICE_OPTIONS = [
  {
    name: 'RAG Models & Assistants',
    desc: 'Retrieval-Augmented Generation grounded in your documents with vector search and citations.',
  },
  {
    name: 'Gen AI & Agentic AI',
    desc: 'LLM-powered workflows, tool-using agents, and automated reasoning pipelines.',
  },
  {
    name: 'Machine Learning',
    desc: 'Classification, regression, and predictive modeling pipelines in Python & Scikit-learn.',
  },
  {
    name: 'Deep Learning & Vision',
    desc: 'Convolutional neural networks, transfer learning, and image classification models.',
  },
  {
    name: 'Data Analysis & EDA',
    desc: 'Data cleaning, SQL querying, feature engineering, and actionable insight extraction.',
  },
];

const PROJECT_TYPES = [
  { value: 'RAG / Gen AI Assistant', sub: 'Document Q&A, policy or knowledge bot' },
  { value: 'Predictive ML Model', sub: 'Classification, regression, or forecasting' },
  { value: 'Deep Learning / Vision', sub: 'Image classification or neural pipeline' },
  { value: 'Data Analysis & Pipeline', sub: 'EDA, SQL, and feature engineering' },
  { value: 'Full-time / Internship Role', sub: 'Data Scientist or AI Engineer opportunity' },
];

const BUDGETS = [
  'Full-time / Internship',
  '$300 – $800',
  '$800 – $2,000',
  "Let's discuss",
];
const TIMELINES = ['Immediately', 'Within 2 weeks', 'Within a month', 'Flexible'];

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="m2.5 6.2 2.3 2.3 4.7-5" />
  </svg>
);

export function ContactPage() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [services, setServices] = useState<string[]>([]);
  const [projectType, setProjectType] = useState('');
  const [pkOpen, setPkOpen] = useState(false);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (val: string) => {
    setServices(prev => (prev.includes(val) ? prev.filter(s => s !== val) : [...prev, val]));
    setErrors(e => ({ ...e, services: '' }));
  };

  const validateStep = (s: number) => {
    const nextErr: Record<string, string> = {};
    if (s === 0 && services.length === 0) {
      nextErr.services = 'Please choose at least one area.';
    }
    if (s === 1) {
      if (!projectType) nextErr.budget = 'Please choose a project or role type.';
      if (!budget) nextErr.price = 'Please choose an engagement type.';
      if (!timeline) nextErr.timeline = 'Please choose a timeline.';
    }
    if (s === 2) {
      if (!name.trim()) nextErr.name = 'Please enter your name.';
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        nextErr.email = 'Please enter a valid email address.';
      }
      if (!notes.trim()) nextErr.notes = 'Please share a few details about the project or role.';
    }
    setErrors(nextErr);
    return Object.keys(nextErr).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    const next = Math.min(3, step + 1);
    setStep(next);
    setMaxStep(m => Math.max(m, next));
  };

  const goBack = () => {
    setStep(s => Math.max(0, s - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    setSubmitted(true);
  };

  return (
    <section className="ct" data-hero aria-labelledby="ct-t">
      <div className="wrap ct-grid">
        <div className="ct-head">
          <h1 className="ct-t" id="ct-t">
            <span className="ln">
              <span>Tell me about</span>
            </span>{' '}
            <span className="ln">
              <span>your AI project</span>
            </span>
          </h1>
          <p className="lead rv">
            Four short steps, about two minutes. Whether it&apos;s a RAG model, Gen AI workflow, ML
            pipeline, or a Data Science role, I reply within one working day.
          </p>
        </div>

        <div className="ct-info rv">
          <a className="ct-mail" href="mailto:chapparajesh64@gmail.com">
            <span className="mono">Email</span>
            <b>chapparajesh64@gmail.com</b>
          </a>
          <dl className="ct-dl">
            <div>
              <dt className="mono">Focus</dt>
              <dd>Data Science, Machine Learning, RAG &amp; Gen AI systems</dd>
            </div>
            <div>
              <dt className="mono">Reply</dt>
              <dd>By email or call, within one working day</dd>
            </div>
            <div>
              <dt className="mono">Now</dt>
              <dd>
                <span className="live" />
                Available for projects &amp; Data Science roles
              </dd>
            </div>
          </dl>
        </div>

        <div className="ct-form">
          {submitted ? (
            <div className="enq" style={{ padding: '40px 32px' }}>
              <span className="mono" style={{ color: 'var(--acc)' }}>
                Enquiry received
              </span>
              <h2 className="h2" style={{ marginTop: 12, marginBottom: 16 }}>
                Thank you, {name}.
              </h2>
              <p className="lead" style={{ marginBottom: 24 }}>
                I&apos;ve noted your details ({services.join(', ')}) and will reply to{' '}
                <strong>{email}</strong> within one working day.
              </p>
              <button
                type="button"
                className="btn sm"
                onClick={() => {
                  setSubmitted(false);
                  setStep(0);
                }}
              >
                <span>Send another enquiry</span>
                <DoubleArrow />
              </button>
            </div>
          ) : (
            <form className="enq" id="enq" onSubmit={handleSubmit} noValidate>
              <div className="enq-hd">
                <ol className="enq-steps-nav" aria-label="Enquiry steps">
                  {['Focus', 'Scope', 'Details', 'Review'].map((label, i) => (
                    <li key={label}>
                      <button
                        type="button"
                        aria-current={step === i ? 'step' : undefined}
                        disabled={i > maxStep}
                        onClick={() => i <= maxStep && setStep(i)}
                      >
                        <span className="mono tn">{String(i + 1).padStart(2, '0')}</span>
                        {label}
                      </button>
                    </li>
                  ))}
                </ol>
                <div className="enq-track" aria-hidden="true">
                  <i style={{ width: `${((step + 1) / 4) * 100}%` }} />
                </div>
              </div>

              <div className="enq-body">
                {step === 0 && (
                  <fieldset className="st on">
                    <legend className="st-h">What are you looking to build?</legend>
                    <p className="st-s">Choose as many as apply.</p>
                    <div className="chips">
                      {SERVICE_OPTIONS.map(s => {
                        const checked = services.includes(s.name);
                        return (
                          <label className="chip" key={s.name}>
                            <input
                              type="checkbox"
                              name="services"
                              value={s.name}
                              checked={checked}
                              onChange={() => toggleService(s.name)}
                            />
                            <span className="chip-in">
                              <span className="chip-ck">
                                <CheckIcon />
                              </span>
                              <span>
                                <b>{s.name}</b>
                                <span>{s.desc}</span>
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.services && <p className="err">{errors.services}</p>}
                  </fieldset>
                )}

                {step === 1 && (
                  <fieldset className="st on">
                    <legend className="st-h">Scope and timing</legend>
                    <p className="st-s">
                      A rough idea is fine—we can refine the dataset, architecture, and metrics on
                      a quick call.
                    </p>
                    <div className="grp">
                      <span className="grp-l" id="g-budget">
                        Project / Role
                      </span>
                      <div className={`pk${pkOpen ? ' open' : ''}`}>
                        <button
                          type="button"
                          className="pk-btn"
                          aria-expanded={pkOpen}
                          onClick={() => setPkOpen(o => !o)}
                        >
                          <span className={`pk-v${projectType ? '' : ' ph'}`}>
                            <b>{projectType || 'Choose a project or role type'}</b>
                            <small>
                              {PROJECT_TYPES.find(t => t.value === projectType)?.sub || ''}
                            </small>
                          </span>
                          <span className="pk-ch" aria-hidden="true">
                            <svg
                              viewBox="0 0 12 12"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <path d="M2.5 4.5 6 8l3.5-3.5" />
                            </svg>
                          </span>
                        </button>
                        {pkOpen && (
                          <div className="pk-pop" style={{ display: 'block' }}>
                            <div className="pk-in">
                              <div className="chips chips-r" role="radiogroup">
                                {PROJECT_TYPES.map(pt => (
                                  <label className="chip sm" key={pt.value}>
                                    <input
                                      type="radio"
                                      name="budget"
                                      value={pt.value}
                                      checked={projectType === pt.value}
                                      onChange={() => {
                                        setProjectType(pt.value);
                                        setPkOpen(false);
                                        setErrors(e => ({ ...e, budget: '' }));
                                      }}
                                    />
                                    <span className="chip-in">
                                      <span className="chip-ck">
                                        <CheckIcon />
                                      </span>
                                      <span>
                                        <b>{pt.value}</b>
                                        <span>{pt.sub}</span>
                                      </span>
                                    </span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      {errors.budget && <p className="err">{errors.budget}</p>}
                    </div>

                    <div className="grp">
                      <div className="grp-row">
                        <span className="grp-l">Engagement / Budget</span>
                      </div>
                      <div className="chips chips-t" role="radiogroup">
                        {BUDGETS.map(b => (
                          <label className="chip pill" key={b}>
                            <input
                              type="radio"
                              name="price"
                              value={b}
                              checked={budget === b}
                              onChange={() => {
                                setBudget(b);
                                setErrors(e => ({ ...e, price: '' }));
                              }}
                            />
                            <span className="chip-in">
                              <span className="chip-ck">
                                <CheckIcon />
                              </span>
                              <b>{b}</b>
                            </span>
                          </label>
                        ))}
                      </div>
                      {errors.price && <p className="err">{errors.price}</p>}
                    </div>

                    <div className="grp">
                      <span className="grp-l">Timeline</span>
                      <div className="chips chips-t" role="radiogroup">
                        {TIMELINES.map(t => (
                          <label className="chip pill" key={t}>
                            <input
                              type="radio"
                              name="timeline"
                              value={t}
                              checked={timeline === t}
                              onChange={() => {
                                setTimeline(t);
                                setErrors(e => ({ ...e, timeline: '' }));
                              }}
                            />
                            <span className="chip-in">
                              <span className="chip-ck">
                                <CheckIcon />
                              </span>
                              <b>{t}</b>
                            </span>
                          </label>
                        ))}
                      </div>
                      {errors.timeline && <p className="err">{errors.timeline}</p>}
                    </div>
                  </fieldset>
                )}

                {step === 2 && (
                  <fieldset className="st on">
                    <legend className="st-h">About you</legend>
                    <p className="st-s">Where should I reply, and what problem are we solving?</p>
                    <div className="flds">
                      <div className="fld">
                        <label htmlFor="f-name">Your name</label>
                        <input
                          id="f-name"
                          type="text"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          placeholder="Jane Doe"
                        />
                        {errors.name && <p className="err">{errors.name}</p>}
                      </div>
                      <div className="fld">
                        <label htmlFor="f-email">Email address</label>
                        <input
                          id="f-email"
                          type="email"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          placeholder="jane@company.com"
                        />
                        {errors.email && <p className="err">{errors.email}</p>}
                      </div>
                      <div className="fld">
                        <label htmlFor="f-wa">Phone or LinkedIn (optional)</label>
                        <input
                          id="f-wa"
                          type="text"
                          value={whatsapp}
                          onChange={e => setWhatsapp(e.target.value)}
                          placeholder="+91 ... or linkedin.com/in/..."
                        />
                      </div>
                      <div className="fld">
                        <label htmlFor="f-notes">Project or role details</label>
                        <textarea
                          id="f-notes"
                          rows={4}
                          value={notes}
                          onChange={e => setNotes(e.target.value)}
                          placeholder="Share a few lines about your RAG/Gen AI use case, dataset, ML goal, or Data Science role."
                        />
                        {errors.notes && <p className="err">{errors.notes}</p>}
                      </div>
                    </div>
                  </fieldset>
                )}

                {step === 3 && (
                  <fieldset className="st on">
                    <legend className="st-h">Review and send</legend>
                    <p className="st-s">Check your details before sending.</p>
                    <dl className="ct-dl" style={{ marginTop: 16 }}>
                      <div>
                        <dt className="mono">Focus</dt>
                        <dd>{services.join(', ')}</dd>
                      </div>
                      <div>
                        <dt className="mono">Scope</dt>
                        <dd>
                          {projectType} · {budget} · {timeline}
                        </dd>
                      </div>
                      <div>
                        <dt className="mono">Contact</dt>
                        <dd>
                          {name} ({email}) {whatsapp ? `· ${whatsapp}` : ''}
                        </dd>
                      </div>
                      <div>
                        <dt className="mono">Notes</dt>
                        <dd>{notes}</dd>
                      </div>
                    </dl>
                  </fieldset>
                )}
              </div>

              <div
                className="enq-ft"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '20px 28px',
                  borderTop: '1px solid var(--line)',
                }}
              >
                {step > 0 ? (
                  <button type="button" className="btn sm" onClick={goBack}>
                    <span>Back</span>
                  </button>
                ) : (
                  <span />
                )}
                {step < 3 ? (
                  <button type="button" className="btn acc sm" onClick={goNext}>
                    <span>Continue</span>
                    <DoubleArrow />
                  </button>
                ) : (
                  <button type="submit" className="btn acc sm">
                    <span>Send enquiry</span>
                    <DoubleArrow />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
