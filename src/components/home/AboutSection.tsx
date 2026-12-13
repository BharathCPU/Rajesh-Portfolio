export function AboutSection() {
  return (
    <section className="me" id="about" aria-labelledby="me-h">
      <div className="wrap me-in">
        <figure className="me-ph rv">
          <img
            src="/assets/rajesh-about-real.jpg"
            alt="Rajesh looking up"
            loading="lazy"
            style={{ objectPosition: '50% 45%' }}
          />
        </figure>
        <div className="me-tx">
          <h2 className="h2" id="me-h">
            <span className="ln">
              <span>I&apos;m Rajesh.</span>
            </span>{' '}
            <span className="ln">
              <span className="dim2">I care about the</span>
            </span>{' '}
            <span className="ln">
              <span className="dim2">details nobody notices</span>
            </span>{' '}
            <span className="ln">
              <span className="dim2">until they&apos;re wrong.</span>
            </span>
          </h2>
          <p className="lead rv">
            I&apos;m a Data Scientist focused on turning messy real-world data into reliable machine
            learning models, deep learning classifiers, and RAG systems. A solution is complete
            only when it works as cleanly in production as it does in evaluation.
          </p>
        </div>
      </div>
    </section>
  );
}
