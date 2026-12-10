import { LiquidBlob } from '../components/Hero/LiquidBlob';
import { siteContent } from '../data/content';
import { Link } from '../router';
import '../styles/pages.css';

export function AdGenerationPage() {
  const page = siteContent.adGenerationPage;

  return (
    <>
      <section className="page-hero" aria-labelledby="adgen-heading">
        <div className="hero__blobs" aria-hidden="true">
          <LiquidBlob variant="top" />
          <LiquidBlob variant="lower" />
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
                  Ad Generation
                </span>
              </li>
            </ol>
          </nav>

          <span className="page-eyebrow">{page.eyebrow}</span>
          <h1 className="page-hero__title" id="adgen-heading">
            {page.h1}
          </h1>
          <p className="page-hero__lead">{page.intro}</p>
          <p className="page-hero__sublead">{page.audienceNote}</p>

          <div className="page-actions">
            <Link className="btn-primary" href="/contact/">
              Start an Ad Creative Project
            </Link>
            <Link className="btn-secondary" href="/web-development/">
              Explore Web Development
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="adgen-deliverables-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="adgen-deliverables-heading">
              Ad Generation Deliverables
            </h2>
            <p className="page-section__intro">
              High-clarity visual assets crafted to help startups and businesses across Coimbatore, Tamil Nadu, and India test angles and launch campaigns faster.
            </p>
          </div>

          <div className="page-grid page-grid--2">
            {page.deliverables.map((item) => (
              <article key={item.title} className="glass-card glass-card--warm">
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

      <section className="page-section" aria-labelledby="adgen-formats-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="adgen-formats-heading">
              Multi-Format Creative Specifications
            </h2>
            <p className="page-section__intro">
              Assets adapted cleanly for the placements where your audience discovers your brand.
            </p>
          </div>

          <div className="page-grid page-grid--3">
            {page.formats.map((format) => (
              <article key={format.label} className="glass-card glass-card--warm">
                <span className="format-badge">{format.spec}</span>
                <h3 className="glass-card__title">{format.label}</h3>
                <p className="glass-card__text">{format.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="adgen-workflow-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="adgen-workflow-heading">
              Creative Production Workflow
            </h2>
            <p className="page-section__intro">
              A focused five-step process that keeps art direction aligned with your offer and brand identity.
            </p>
          </div>

          <ol className="step-list">
            {page.workflowSteps.map((step) => (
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

      <section className="page-section" aria-labelledby="adgen-faq-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="adgen-faq-heading">
              Ad Generation FAQs
            </h2>
            <p className="page-section__intro">
              Answers to common questions about creative production, brand consistency, and campaign formats.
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

      <section className="page-section" aria-labelledby="adgen-cta-heading">
        <div className="container">
          <div className="cta-banner">
            <h2 className="cta-banner__title" id="adgen-cta-heading">
              Need campaign creatives that match a high-converting landing page?
            </h2>
            <p className="cta-banner__text">
              Combine AI-powered ad generation with dedicated{' '}
              <Link className="contact__link" href="/web-development/">
                landing page development
              </Link>{' '}
              so your ads and destination page share one cohesive visual story.
            </p>
            <div className="page-actions">
              <Link className="btn-primary" href="/contact/">
                Discuss Your Campaign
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
