import { m, MotionConfig } from 'motion/react';
import { useMemo } from 'react';
import { siteContent } from '../../data/content';
import { getRouteRevealDelay, navigate } from '../../lib/router';
import './ServicePage.css';

const EASE = [0.22, 1, 0.36, 1] as const;

export function AllServicesPage() {
  const { heading, intro, items } = siteContent.services;
  const delayOffset = useMemo(() => getRouteRevealDelay(), []);

  return (
    <MotionConfig reducedMotion="user">
      <section className="service-page" aria-labelledby="all-services-heading">
        <div className="container service-page__container">
          <m.nav
            className="service-breadcrumb"
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: delayOffset, ease: EASE }}
          >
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
          </m.nav>

          <m.header
            className="service-hero"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delayOffset + 0.06, ease: EASE }}
          >
            <h1 className="service-hero__title" id="all-services-heading">
              {heading}
            </h1>
            <p className="service-hero__overview">{intro}</p>
          </m.header>

          <div className="all-services-list">
            {items.map((service, index) => (
              <m.article
                key={service.id}
                className={`all-service-panel all-service-panel--${service.variant}`}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: delayOffset + 0.14 + index * 0.09, ease: EASE }}
              >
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
                    {service.pricing ? (
                      <span className="all-service-panel__pricing">{service.pricing.summary}</span>
                    ) : service.id === 'web' ? (
                      <span className="all-service-panel__pricing">{siteContent.webPricing.summary}</span>
                    ) : null}
                  </div>
                </div>
              </m.article>
            ))}
          </div>

          <m.div
            className="service-cta-banner"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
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
          </m.div>

          <m.nav
            className="service-switcher"
            aria-label="Quick page navigation"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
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
          </m.nav>
        </div>
      </section>
    </MotionConfig>
  );
}
