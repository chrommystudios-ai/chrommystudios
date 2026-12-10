import { siteContent, type ServiceItem } from '../../data/content';
import { navigate } from '../../lib/router';
import { LiquidBlob } from '../Hero/LiquidBlob';
import { Process } from '../Process/Process';
import './ServicePage.css';

interface ServiceDetailPageProps {
  service: ServiceItem;
}

export function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const otherServices = siteContent.services.items.filter((item) => item.id !== service.id);

  return (
    <section
      className={`service-page service-detail--${service.variant}`}
      aria-labelledby="service-detail-heading"
    >
      <div className="service-page__blobs" aria-hidden="true">
        <LiquidBlob variant="top" className="service-page__blob--top" />
        <LiquidBlob variant="accent" className="service-page__blob--side" />
      </div>

      <div className="container service-page__container">
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <a
            className="service-breadcrumb__link"
            href="/#home"
            onClick={(e) => {
              e.preventDefault();
              navigate('/#home');
            }}
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            className="service-breadcrumb__link"
            href={siteContent.services.allServicesPath}
            onClick={(e) => {
              e.preventDefault();
              navigate(siteContent.services.allServicesPath);
            }}
          >
            Services
          </a>
          <span aria-hidden="true">/</span>
          <span className="service-breadcrumb__current" aria-current="page">
            {service.title}
          </span>
        </nav>

        <header className={`service-hero service-hero--${service.variant}`}>
          <span className="service-hero__badge">
            <span className="service-hero__badge-dot" aria-hidden="true" />
            <span>Service {service.number}</span>
          </span>

          <h1 className="service-hero__title" id="service-detail-heading">
            {service.title}
          </h1>
          <p className="service-hero__tagline">{service.tagline}</p>
          <p className="service-hero__overview">{service.overview}</p>

          <div className="service-hero__actions">
            <a
              className="service-btn-primary"
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#contact');
              }}
            >
              Start a {service.title} Project
            </a>
            <a
              className="service-btn-secondary"
              href={siteContent.services.allServicesPath}
              onClick={(e) => {
                e.preventDefault();
                navigate(siteContent.services.allServicesPath);
              }}
            >
              All Services
            </a>
          </div>
        </header>

        <div className="service-detail-grid">
          <div className="service-detail-card">
            <h2 className="service-detail-card__heading">What We Deliver</h2>
            <ul className="service-detail-card__list">
              {service.deliverables.map((item) => (
                <li key={item} className="service-detail-card__item">
                  <span className="service-detail-card__dot" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="service-detail-card__turnaround">
              Estimated turnaround: <strong>{service.turnaround}</strong>
            </p>
          </div>

          <div className="service-detail-card">
            <h2 className="service-detail-card__heading">Ideal For</h2>
            <ul className="service-detail-card__list">
              {service.idealFor.map((useCase) => (
                <li key={useCase} className="service-detail-card__item">
                  <span className="service-detail-card__dot" aria-hidden="true" />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="service-highlights">
          <h2 className="service-highlights__title">How We Approach {service.title}</h2>
          <div className="service-highlights__grid">
            {service.highlights.map((highlight) => (
              <article key={highlight.title} className="service-highlight-card">
                <h3 className="service-highlight-card__title">{highlight.title}</h3>
                <p className="service-highlight-card__desc">{highlight.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="service-process-section">
          <Process
            key={service.id}
            heading={`${service.title} Process`}
            intro={service.processIntro}
            steps={service.processSteps}
            embedded
          />
        </div>

        <div className="service-cta-banner">
          <div>
            <h2 className="service-cta-banner__title">Ready to build something memorable?</h2>
            <p className="service-cta-banner__desc">
              Share your goals, timeline, and references—we will get back with a clear plan.
            </p>
          </div>
          <a
            className="service-btn-primary"
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              navigate('/#contact');
            }}
          >
            Contact Us
          </a>
        </div>

        <nav className="service-switcher" aria-label="Quick page navigation">
          <div className="service-switcher__quick">
            <a
              className="service-switcher__link"
              href="/#home"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#home');
              }}
            >
              Home
            </a>
            <a
              className="service-switcher__link"
              href="/#about"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#about');
              }}
            >
              About
            </a>
            <a
              className="service-switcher__link"
              href={siteContent.services.allServicesPath}
              onClick={(e) => {
                e.preventDefault();
                navigate(siteContent.services.allServicesPath);
              }}
            >
              All Services
            </a>
            <a
              className="service-switcher__link"
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#contact');
              }}
            >
              Contact
            </a>
          </div>

          {otherServices.map((other) => (
            <a
              key={other.id}
              className="service-switcher__link"
              href={other.path}
              onClick={(e) => {
                e.preventDefault();
                navigate(other.path);
              }}
            >
              Next: {other.title} →
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
