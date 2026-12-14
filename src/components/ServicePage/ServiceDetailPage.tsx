import { m, MotionConfig } from 'motion/react';
import { useMemo } from 'react';
import { siteContent, type ServiceItem } from '../../data/content';
import { getRouteRevealDelay, navigate } from '../../lib/router';
import { Process } from '../Process/Process';
import { WebsitePricing } from '../WebsitePricing/WebsitePricing';
import './ServicePage.css';

interface ServiceDetailPageProps {
  service: ServiceItem;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const otherServices = siteContent.services.items.filter((item) => item.id !== service.id);
  const delayOffset = useMemo(() => getRouteRevealDelay(), []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={`service-page service-detail--${service.variant}`}
        aria-labelledby="service-detail-heading"
      >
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
          </m.nav>

          <m.header
            className={`service-hero service-hero--${service.variant}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delayOffset + 0.06, ease: EASE }}
          >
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
          </m.header>

          <div className="service-detail-grid">
            <m.div
              className="service-detail-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: delayOffset + 0.14, ease: EASE }}
            >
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
            </m.div>

            <m.div
              className="service-detail-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: delayOffset + 0.22, ease: EASE }}
            >
              <h2 className="service-detail-card__heading">Ideal For</h2>
              <ul className="service-detail-card__list">
                {service.idealFor.map((useCase) => (
                  <li key={useCase} className="service-detail-card__item">
                    <span className="service-detail-card__dot" aria-hidden="true" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          </div>

          {service.id === 'web' && <WebsitePricing embedded />}

          {service.pricing && (
            <section className="service-pricing" aria-labelledby="service-pricing-heading">
              <m.div
                className="service-pricing__header"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <h2 className="service-pricing__title" id="service-pricing-heading">
                  {service.pricing.heading}
                </h2>
                <p className="service-pricing__intro">{service.pricing.intro}</p>
              </m.div>

              <div
                className={`service-pricing__grid${
                  service.pricing.tiers.length === 3 ? ' service-pricing__grid--3' : ''
                }`}
              >
                {service.pricing.tiers.map((tier, index) => (
                  <m.article
                    key={tier.id}
                    className={`pricing-card${tier.featured ? ' pricing-card--featured' : ''}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
                  >
                    <span className="pricing-card__badge">{tier.badge}</span>
                    <h3 className="pricing-card__title">{tier.title}</h3>

                    <div className="pricing-card__price-row">
                      <span className="pricing-card__price">{tier.price}</span>
                      <span className="pricing-card__unit">{tier.unit}</span>
                    </div>

                    <p className="pricing-card__desc">{tier.description}</p>

                    <ul className="pricing-card__list" aria-label={`${tier.title} features`}>
                      {tier.features.map((feature) => (
                        <li key={feature} className="pricing-card__item">
                          <span className="pricing-card__dot" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      className="pricing-card__cta"
                      href="/#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('/#contact');
                      }}
                    >
                      <span>Choose Plan</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </m.article>
                ))}
              </div>
            </section>
          )}

          <div className="service-highlights">
            <m.h2
              className="service-highlights__title"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              How We Approach {service.title}
            </m.h2>
            <div className="service-highlights__grid">
              {service.highlights.map((highlight, index) => (
                <m.article
                  key={highlight.title}
                  className="service-highlight-card"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
                >
                  <h3 className="service-highlight-card__title">{highlight.title}</h3>
                  <p className="service-highlight-card__desc">{highlight.description}</p>
                </m.article>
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

          <m.div
            className="service-cta-banner"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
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

            <div className="service-switcher__quick">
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
            </div>
          </m.nav>
        </div>
      </section>
    </MotionConfig>
  );
}
