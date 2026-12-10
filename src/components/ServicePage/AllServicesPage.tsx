import { siteContent } from '../../data/content';
import { navigate } from '../../lib/router';
import { LiquidBlob } from '../Hero/LiquidBlob';
import './ServicePage.css';

export function AllServicesPage() {
  const { heading, intro, items } = siteContent.services;

  return (
    <section className="service-page" aria-labelledby="all-services-heading">
      <div className="service-page__blobs" aria-hidden="true">
        <LiquidBlob variant="top" className="service-page__blob--top" />
        <LiquidBlob variant="accent" className="service-page__blob--side" />
      </div>

      <div className="container service-page__container">
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <a
            className="service-breadcrumb__link"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="service-breadcrumb__current" aria-current="page">
            Services
          </span>
        </nav>

        <header className="service-hero">
          <h1 className="service-hero__title" id="all-services-heading">
            {heading}
          </h1>
          <p className="service-hero__overview">{intro}</p>
        </header>

        <div className="all-services-list">
          {items.map((service) => (
            <article key={service.id} className={`all-service-panel all-service-panel--${service.variant}`}>
              <div className="all-service-panel__main">
                <div className="all-service-panel__top">
                  <span className="all-service-panel__num" aria-hidden="true">
                    {service.number}
                  </span>
                  <h2 className="all-service-panel__title">{service.title}</h2>
                </div>
                <p className="all-service-panel__tagline">{service.tagline}</p>
                <p className="all-service-panel__desc">{service.overview}</p>
                <div className="service-hero__actions">
                  <a
                    className="service-btn-primary"
                    href={service.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(service.path);
                    }}
                  >
                    Explore {service.title} →
                  </a>
                </div>
              </div>

              <div className="all-service-panel__meta">
                <ul className="all-service-panel__deliverables" aria-label={`${service.title} deliverables`}>
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable} className="all-service-panel__item">
                      <span className="all-service-panel__dot" aria-hidden="true" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>

                <div className="all-service-panel__footer">
                  <span className="all-service-panel__turnaround">Typical timeline: {service.turnaround}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="service-cta-banner">
          <div>
            <h2 className="service-cta-banner__title">Have a project in mind?</h2>
            <p className="service-cta-banner__desc">
              Tell us whether you need a custom website, a poster series, or both—we will map out the scope together.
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
            Start a Project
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
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#contact');
              }}
            >
              Contact
            </a>
          </div>
        </nav>
      </div>
    </section>
  );
}
