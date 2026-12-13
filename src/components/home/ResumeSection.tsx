import { DoubleArrow } from '../ArrowIcon';

export function ResumeSection() {
  return (
    <section className="cv" id="resume" aria-labelledby="cv-h">
      <div className="wrap shead">
        <h2 className="h2" id="cv-h">
          <span className="ln">
            <span>My résumé</span>
          </span>
        </h2>
        <div className="r rv">
          <p>The short version: internships, education and tools.</p>
        </div>
      </div>
      <div className="wrap cv-in">
        <div className="cv-card rv">
          <div>
            <p className="mono">Rajesh Sappa</p>
            <p className="cv-role">
              Data Scientist, building intelligent machine learning solutions and data-driven
              systems.
            </p>
          </div>
          <div className="cv-act">
            <a
              className="btn acc"
              href="/assets/Sappa_Rajesh_Resume.pdf"
              download="Sappa_Rajesh_Resume.pdf"
            >
              <span>Download CV</span>
              <DoubleArrow />
            </a>
            <a
              className="tl"
              href="https://drive.google.com/file/d/1HCD58J2qDDQsybgnD52lj2I8Eu7rtBH_/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              View in browser
            </a>
          </div>
          <p className="mono cv-meta">PDF · Sappa_Rajesh_Resume.pdf</p>
        </div>
        <dl className="cv-list">
          <div className="rv">
            <dt className="mono">Now</dt>
            <dd>
              <b>Data Science with Agentic AI Intern, Cyberixa</b>
              <span className="mono">Nov 24 – present · 2 months</span>
              <p>
                Working on Data Science and Agentic AI workflows, building intelligent data-driven
                pipelines and autonomous AI solutions.
              </p>
            </dd>
          </div>
          <div className="rv">
            <dt className="mono">Before</dt>
            <dd>
              <b>Intern – Optical Fiber Communication, Bharat Sanchar Nigam Limited (BSNL)</b>
              <span className="mono">22 Feb 2025 – 29 Mar 2025 · 6 Weeks</span>
              <p>
                Acquired hands-on knowledge in fiber optic communication systems. Observed and
                understood fiber splicing, signal routing, and real-time troubleshooting processes.
              </p>
            </dd>
          </div>
          <div className="rv">
            <dt className="mono">Education</dt>
            <dd>
              <b>B.Tech, Raghu Institute of Technology</b>
              <span className="mono">2022 – 2026</span>
              <p>CGPA: 7.84</p>
            </dd>
          </div>
          <div className="rv">
            <dt className="mono">Tools</dt>
            <dd>
              <ul className="cv-tools">
                <li>Python</li>
                <li>SQL</li>
                <li>NumPy</li>
                <li>Pandas</li>
                <li>Scikit-learn</li>
                <li>Deep Learning</li>
                <li>NLP</li>
                <li>RAG</li>
                <li>Agentic AI</li>
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
