import { siteContent } from '../../data/content';
import { navigate } from '../../lib/router';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/')) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer__top">
        <div className="footer__brand-col">
          <a
            className="footer__brand"
            href="/#home"
            onClick={(e) => handleNavClick(e, '/#home')}
          >
            <img
              className="footer__logo"
              src={siteContent.logo.src}
              alt={siteContent.logo.alt}
              width={32}
              height={32}
            />
            <span>{siteContent.companyName}</span>
          </a>
          <p className="footer__tagline">{siteContent.footer.tagline}</p>

          <div className="footer__socials" aria-label="Social and contact links">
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
              href="/#contact"
              aria-label="X (formerly Twitter)"
              onClick={(e) => handleNavClick(e, '/#contact')}
            >
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                <path
                  d="M4 4l6.5 8.5L4.3 20h2.1l5.1-5.8L16 20h4l-6.8-9L19 4h-2.1l-4.7 5.3L8 4H4Z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              className="footer__social-link"
              href="/#contact"
              aria-label="Instagram"
              onClick={(e) => handleNavClick(e, '/#contact')}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="17.3" cy="6.7" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              className="footer__social-link"
              href="/#contact"
              aria-label="LinkedIn"
              onClick={(e) => handleNavClick(e, '/#contact')}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path
                  d="M8 10.5v6M8 7.5v.5M12 16.5v-3.5a2.2 2.2 0 0 1 4.4 0v3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <nav className="footer__columns" aria-label="Footer navigation">
          {siteContent.footer.columns.map((col) => (
            <div key={col.heading} className="footer__col">
              <h3 className="footer__col-heading">{col.heading}</h3>
              <ul className="footer__col-list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      className="footer__link"
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <p className="footer__copy">
        © {year} {siteContent.companyName}.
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
