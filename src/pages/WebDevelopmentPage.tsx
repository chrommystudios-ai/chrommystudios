import { LiquidBlob } from '../components/Hero/LiquidBlob';
import { siteContent } from '../data/content';
import { Link } from '../router';
import '../styles/pages.css';

export function WebDevelopmentPage() {
  const page = siteContent.webDevelopmentPage;

  return (
    <>
      <section className="page-hero" aria-labelledby="webdev-heading">
        <div className="hero__blobs" aria-hidden="true">
          <LiquidBlob variant="top" />
          <LiquidBlob variant="right" />
        </div>

        <div className="container page-hero__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol className="breadcrumb__list">
              <li className="breadcrumb__item">
                <Link className="breadcrumb__link" href="/">
                  Home
                </Link>
              </li>
              <li className="breadcrumb__item" aria-hidden="true">
                /
              </li>
              <li className="breadcrumb__item">
                <span className="breadcrumb__current" aria-current="page">
                  Web Development
                </span>
              </li>
            </ol>
          </nav>

          <span className="page-eyebrow">{page.eyebrow}</span>
          <h1 className="page-hero__title" id="webdev-heading">
            {page.h1}
          </h1>
          <p className="page-hero__lead">{page.intro}</p>
          <p className="page-hero__sublead">{page.audienceNote}</p>

          <div className="page-actions">
            <Link className="btn-primary" href="/contact/">
              Start a Web Project
            </Link>
            <Link className="btn-secondary" href="/ad-generation/">
              Explore Ad Generation
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="webdev-deliverables-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="webdev-deliverables-heading">
              Web Development Deliverables
            </h2>
            <p className="page-section__intro">
              Every engagement is scoped around clear outcomes for small businesses, startups, and teams across Coimbatore, Tamil Nadu, and India.
            </p>
          </div>

          <div className="page-grid page-grid--2">
            {page.deliverables.map((item) => (
              <article key={item.title} className="glass-card">
                <h3 className="glass-card__title">{item.title}</h3>
                <p className="glass-card__text">{item.description}</p>
                <ul className="glass-card__list">
                  {item.points.map((point) => (
                    <li key={point}>
                      <span className="glass-card__dot" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="webdev-tech-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="webdev-tech-heading">
              Engineering &amp; Technology Foundation
            </h2>
            <p className="page-section__intro">
              Built with lean, modern web technologies for fast load times, accessibility, and clean search indexing.
            </p>
          </div>

          <div className="page-grid page-grid--2">
            {page.technologies.map((tech) => (
              <article key={tech.name} className="glass-card">
                <h3 className="glass-card__title">{tech.name}</h3>
                <p className="glass-card__text">{tech.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="webdev-process-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="webdev-process-heading">
              Development Process
            </h2>
            <p className="page-section__intro">
              A clear, remote-friendly five-step workflow from discovery to launch and ongoing support.
            </p>
          </div>

          <ol className="step-list">
            {page.processSteps.map((step) => (
              <li key={step.number} className="step-card">
                <span className="step-card__num" aria-hidden="true">
                  {step.number}
                </span>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section" aria-labelledby="webdev-faq-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="webdev-faq-heading">
              Website Development FAQs
            </h2>
            <p className="page-section__intro">
              Common questions from founders and businesses in Coimbatore and Tamil Nadu starting a new website.
            </p>
          </div>

          <div className="faq-list">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary className="faq-item__summary">{faq.question}</summary>
                <p className="faq-item__answer">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="webdev-cta-heading">
        <div className="container">
          <div className="cta-banner">
            <h2 className="cta-banner__title" id="webdev-cta-heading">
              Ready to build a faster, clearer business website?
            </h2>
            <p className="cta-banner__text">
              Share your goals with our Coimbatore-based team. We collaborate remotely with businesses across Tamil Nadu and India, and can also pair your new site with{' '}
              <Link className="contact__link" href="/ad-generation/">
                AI-powered ad creatives
              </Link>
              .
            </p>
            <div className="page-actions">
              <Link className="btn-primary" href="/contact/">
                Request a Website Quote
              </Link>
              <Link className="btn-secondary" href="/about/">
                About Chrommy Studios
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
