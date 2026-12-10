import { siteContent } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import { navigate } from '../../lib/router';
import './Services.css';

export function Services() {
  const { heading, intro, items, allServicesPath } = siteContent.services;
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`section services reveal${visible ? ' is-visible' : ''}`}
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="services__header">
          <h2 className="section-heading" id="services-heading">
            {heading}
          </h2>
          <p className="services__intro">{intro}</p>
        </div>

        <div className="services__grid">
          {items.map((service) => (
            <article key={service.id} className={`service-card service-card--${service.variant}`}>
              <span className="service-card__num" aria-hidden="true">
                {service.number}
              </span>

              <div className="service-card__body">
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>

                <ul className="service-card__list" aria-label={`${service.title} deliverables`}>
                  {service.deliverables.map((item) => (
                    <li key={item} className="service-card__item">
                      <span className="service-card__dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-card__footer">
                  <a
                    className="service-card__link"
                    href={service.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(service.path);
                    }}
                  >
                    <span>Explore {service.title}</span>
                    <span className="service-card__arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="services__actions">
          <a
            className="services__all-link"
            href={allServicesPath}
            onClick={(e) => {
              e.preventDefault();
              navigate(allServicesPath);
            }}
          >
            <span>View all services</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
