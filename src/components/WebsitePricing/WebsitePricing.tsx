import { m, MotionConfig } from 'motion/react';
import { siteContent } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import { navigate } from '../../lib/router';
import './WebsitePricing.css';

interface WebsitePricingProps {
  embedded?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function WebsitePricing({ embedded = false }: WebsitePricingProps) {
  const { heading, subtitle, customNote, customCtaLabel, whatsappNumber, tiers } = siteContent.webPricing;
  const { ref, visible } = useReveal<HTMLElement>();
  const headingId = embedded ? 'web-pricing-detail-heading' : 'web-pricing-heading';

  const buildWhatsAppHref = (message: string) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const inner = (
    <MotionConfig reducedMotion="user">
      <div className="web-pricing__header">
        <h2 className="web-pricing__heading" id={headingId}>
          {heading}
        </h2>
        <p className="web-pricing__subtitle">{subtitle}</p>
      </div>

      <div className="web-pricing__grid">
        {tiers.map((tier, index) => (
          <m.article
            key={tier.id}
            className={`web-plan${tier.popular ? ' web-plan--popular' : ''}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: index * 0.08, ease: EASE }}
          >
            <div className="web-plan__top">
              <div className="web-plan__meta">
                <span className="web-plan__num" aria-hidden="true">
                  {tier.number}
                </span>
                <span className="web-plan__label">{tier.label}</span>
              </div>
              {tier.popular && <span className="web-plan__badge">POPULAR</span>}
            </div>

            <h3 className="web-plan__title">{tier.title}</h3>

            <div className="web-plan__price-row">
              <span className="web-plan__price">{tier.price}</span>
              <span className="web-plan__billing">
                {tier.priceNote ? `${tier.priceNote} (${tier.billing})` : `(${tier.billing})`}
              </span>
            </div>

            <ul className="web-plan__features" aria-label={`${tier.title} features`}>
              {tier.features.map((feature) => (
                <li key={feature} className="web-plan__feature">
                  <span className="web-plan__check" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="12" height="12" focusable="false">
                      <path
                        d="M3 8.5 L6.5 12 L13 4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="web-plan__footer">
              <p className="web-plan__delivery">{tier.delivery}</p>
              <a
                className="web-plan__cta"
                href={buildWhatsAppHref(tier.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{tier.ctaLabel}</span>
                <svg
                  className="web-plan__cta-arrow"
                  viewBox="0 0 18 18"
                  width="15"
                  height="15"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M4.5 13.5 L13.5 4.5 M6.5 4.5 H13.5 V11.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </m.article>
        ))}
      </div>

      <p className="web-pricing__custom">
        <span>{customNote}</span>{' '}
        <a
          className="web-pricing__custom-link"
          href="/#contact"
          onClick={(e) => {
            e.preventDefault();
            navigate('/#contact');
          }}
        >
          {customCtaLabel} →
        </a>
      </p>
    </MotionConfig>
  );

  if (embedded) {
    return (
      <div className="web-pricing web-pricing--embedded" aria-labelledby={headingId}>
        {inner}
      </div>
    );
  }

  return (
    <section
      ref={ref}
      className={`section web-pricing reveal${visible ? ' is-visible' : ''}`}
      id="website-pricing"
      aria-labelledby={headingId}
    >
      <div className="container">{inner}</div>
    </section>
  );
}
