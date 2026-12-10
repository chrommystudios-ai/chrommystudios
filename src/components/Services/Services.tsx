import { siteContent } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import { Link } from '../../router';
import './Services.css';

export function Services() {
  const { heading, intro, items } = siteContent.services;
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
                  <Link className="service-card__link" href={service.href}>
                    <span>{service.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
