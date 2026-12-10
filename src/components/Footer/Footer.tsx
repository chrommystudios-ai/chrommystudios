import { siteContent } from '../../data/content';
import { Link } from '../../router';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer__top">
        <div className="footer__brand-col">
          <Link className="footer__brand" href="/">
            <img
              className="footer__logo"
              src={siteContent.logo.src}
              alt={siteContent.logo.alt}
              width={32}
              height={32}
              loading="lazy"
              decoding="async"
            />
            <span>{siteContent.companyName}</span>
          </Link>
          <p className="footer__tagline">{siteContent.footer.tagline}</p>

          <div className="footer__socials" aria-label="Direct contact channels">
            <a
              className="footer__social-link"
              href={`mailto:${siteContent.contact.details.email}`}
              aria-label="Email Chrommy Studios"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              className="footer__social-link"
              href={`tel:${siteContent.contact.details.phone.replace(/[^+\d]/g, '')}`}
              aria-label="Call Chrommy Studios"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <nav className="footer__columns" aria-label="Footer navigation">
          {siteContent.footer.columns.map((col) => (
            <div key={col.heading} className="footer__col">
              <h2 className="footer__col-heading">{col.heading}</h2>
              <ul className="footer__col-list">
                {col.links.map((link) => {
                  const isExternalOrProtocol = /^(mailto:|tel:|https?:)/i.test(link.href);
                  return (
                    <li key={link.label}>
                      {isExternalOrProtocol ? (
                        <a className="footer__link" href={link.href}>
                          {link.label}
                        </a>
                      ) : (
                        <Link className="footer__link" href={link.href}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <p className="footer__copy">
        © {year} {siteContent.companyName}. Based in Coimbatore, Tamil Nadu, India.
      </p>

      <div className="footer__visual" aria-hidden="true">
        <p className="footer__wordmark">{siteContent.companyName}</p>
        <svg
          className="footer__liquid-horizon"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          focusable="false"
        >
          <defs>
            <linearGradient id="footer-ridge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--accent-orange)" stopOpacity="0.95" />
              <stop offset="45%" stopColor="var(--accent-coral)" stopOpacity="0.7" />
              <stop offset="75%" stopColor="var(--accent-blue)" stopOpacity="0.85" />
              <stop offset="100%" stopColor="var(--accent-indigo)" stopOpacity="0.95" />
            </linearGradient>

            <radialGradient id="footer-glow-warm" cx="25%" cy="10%" r="55%">
              <stop offset="0%" stopColor="var(--accent-orange)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--blob-core)" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="footer-glow-cool" cx="78%" cy="18%" r="55%">
              <stop offset="0%" stopColor="var(--accent-blue)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--blob-core)" stopOpacity="0" />
            </radialGradient>

            <filter id="footer-ridge-blur" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Back rolling liquid wave */}
          <path
            d="M0,120 C240,56 480,156 760,96 C1040,36 1260,118 1440,86 L1440,240 L0,240 Z"
            fill="var(--blob-core)"
          />
          <path
            d="M0,120 C240,56 480,156 760,96 C1040,36 1260,118 1440,86"
            fill="none"
            stroke="url(#footer-ridge-grad)"
            strokeWidth="5"
            filter="url(#footer-ridge-blur)"
            opacity="0.75"
          />

          {/* Front overlapping liquid earth-half curve */}
          <path
            d="M0,164 C320,84 620,182 960,114 C1180,70 1340,128 1440,108 L1440,240 L0,240 Z"
            fill="var(--blob-core)"
          />
          <path
            d="M0,164 C320,84 620,182 960,114 C1180,70 1340,128 1440,108 L1440,240 L0,240 Z"
            fill="url(#footer-glow-warm)"
          />
          <path
            d="M0,164 C320,84 620,182 960,114 C1180,70 1340,128 1440,108 L1440,240 L0,240 Z"
            fill="url(#footer-glow-cool)"
          />
          <path
            d="M0,164 C320,84 620,182 960,114 C1180,70 1340,128 1440,108"
            fill="none"
            stroke="url(#footer-ridge-grad)"
            strokeWidth="3"
            filter="url(#footer-ridge-blur)"
          />
        </svg>
      </div>
    </footer>
  );
}
