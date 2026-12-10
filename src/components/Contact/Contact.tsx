import { siteContent } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import { Link } from '../../router';
import { LiquidBlob } from '../Hero/LiquidBlob';
import './Contact.css';

export function Contact() {
  const { heading, details } = siteContent.contact;
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`section contact reveal${visible ? ' is-visible' : ''}`}
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact__panel">
          <div className="contact__left">
            <LiquidBlob variant="accent" className="contact__blob" />
            <h2 className="contact__heading" id="contact-heading">
              {heading}
            </h2>
            <div className="contact__dots" aria-hidden="true" />
          </div>

          <div className="contact__right">
            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path
                    d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="11" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <div className="contact__meta">
                <span className="contact__label">Location</span>
                <span className="contact__value">{details.location}</span>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path
                    d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div className="contact__meta">
                <span className="contact__label">Phone</span>
                <a className="contact__value contact__link" href={`tel:${details.phone.replace(/[^+\d]/g, '')}`}>
                  {details.phone}
                </a>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="contact__meta">
                <span className="contact__label">Mail</span>
                <a className="contact__value contact__link" href={`mailto:${details.email}`}>
                  {details.email}
                </a>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div className="contact__meta">
                <span className="contact__label">Project Inquiry</span>
                <Link className="contact__value contact__link" href="/contact/">
                  Prepare a project brief
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
