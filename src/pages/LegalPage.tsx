import { Link } from 'react-router-dom';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  return (
    <section className="lg" data-hero>
      <div className="wrap" style={{ paddingTop: 'clamp(120px, 14vw, 200px)', paddingBottom: 'var(--sec)', maxWidth: 820 }}>
        <Link className="tl" to="/" style={{ marginBottom: 24, display: 'inline-block' }}>
          Back to home
        </Link>
        <h1 className="h2" style={{ marginBottom: 24 }}>
          {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        </h1>
        <p className="lead" style={{ marginBottom: 32 }}>
          {isPrivacy
            ? 'How information shared through this portfolio is collected, used and protected.'
            : 'Terms governing the use of this portfolio and project or hiring enquiries.'}
        </p>
        <div style={{ display: 'grid', gap: 20, color: 'var(--ink-2)', lineHeight: 1.7 }}>
          {isPrivacy ? (
            <>
              <p>
                When you submit an enquiry through the contact form or write to{' '}
                <a href="mailto:chapparajesh64@gmail.com" className="tl">
                  chapparajesh64@gmail.com
                </a>
                , your name, email address and project details are used solely to respond to your
                enquiry and discuss potential work.
              </p>
              <p>
                Your details are never sold, rented or shared with third-party marketers. You may
                request deletion of your correspondence at any time by emailing{' '}
                <a href="mailto:chapparajesh64@gmail.com" className="tl">
                  chapparajesh64@gmail.com
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                All machine learning case studies, project breakdowns, copy and visual assets
                displayed on this portfolio belong to Rajesh Sappa unless otherwise credited.
              </p>
              <p>
                Project timelines, deliverables and fees are agreed in writing before work begins.
                For questions, contact{' '}
                <a href="mailto:chapparajesh64@gmail.com" className="tl">
                  chapparajesh64@gmail.com
                </a>
                .
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
