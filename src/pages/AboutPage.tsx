import { LiquidBlob } from '../components/Hero/LiquidBlob';
import { siteContent } from '../data/content';
import { Link } from '../router';
import '../styles/pages.css';

export function AboutPage() {
  const page = siteContent.aboutPage;

  return (
    <>
      <section className="page-hero" aria-labelledby="about-page-heading">
        <div className="hero__blobs" aria-hidden="true">
          <LiquidBlob variant="top" />
          <LiquidBlob variant="accent" />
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
                  About
                </span>
              </li>
            </ol>
          </nav>

          <span className="page-eyebrow">{page.eyebrow}</span>
          <h1 className="page-hero__title" id="about-page-heading">
            {page.h1}
          </h1>
          <p className="page-hero__lead">{page.lead}</p>
        </div>
      </section>

      <section className="page-section" aria-labelledby="about-story-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="about-story-heading">
              Why Chrommy Studios
            </h2>
          </div>

          <div className="prose-stack">
            {page.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="about-principles-heading">
        <div className="container">
          <div className="page-section__header">
            <h2 className="page-section__title" id="about-principles-heading">
              How We Work
            </h2>
            <p className="page-section__intro">
              Practical collaboration built for small businesses, startups, and growing teams across Tamil Nadu and India.
            </p>
          </div>

          <div className="page-grid page-grid--3">
            {page.focusAreas.map((area) => (
              <article key={area.title} className="glass-card">
                <h3 className="glass-card__title">{area.title}</h3>
                <p className="glass-card__text">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="about-cta-heading">
        <div className="container">
          <div className="cta-banner">
            <h2 className="cta-banner__title" id="about-cta-heading">
              Explore what we can build together
            </h2>
            <p className="cta-banner__text">
              Review our{' '}
              <Link className="contact__link" href="/web-development/">
                website development services
              </Link>{' '}
              and{' '}
              <Link className="contact__link" href="/ad-generation/">
                AI ad generation capabilities
              </Link>
              , or reach out directly to discuss your next project.
            </p>
            <div className="page-actions">
              <Link className="btn-primary" href="/contact/">
                Start a Project
              </Link>
              <Link className="btn-secondary" href="/web-development/">
                Web Development
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
