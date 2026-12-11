import { useEffect, useRef } from 'react';
import { siteContent } from '../../data/content';
import { navigate } from '../../lib/router';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();
  const wordmarkRef = useRef<HTMLParagraphElement>(null);
  const liquidRef = useRef({
    hovered: false,
    tx: 0,
    ty: 0,
    x1: 0,
    y1: 0,
    x2: 0,
    y2: 0,
    x3: 0,
    y3: 0,
    r: 0,
    raf: 0,
    reduced: false,
  });

  useEffect(() => {
    liquidRef.current.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = liquidRef.current;
    return () => {
      if (state.raf) cancelAnimationFrame(state.raf);
    };
  }, []);

  const stepLiquid = () => {
    const el = wordmarkRef.current;
    const s = liquidRef.current;
    s.raf = 0;
    if (!el) return;

    const maxR = Math.min(220, Math.max(115, el.clientWidth * 0.16));
    const targetR = s.hovered ? maxR : 0;

    if (s.reduced) {
      s.x1 = s.x2 = s.x3 = s.tx;
      s.y1 = s.y2 = s.y3 = s.ty;
      s.r = targetR;
    } else {
      s.x1 += (s.tx - s.x1) * 0.22;
      s.y1 += (s.ty - s.y1) * 0.22;
      s.x2 += (s.x1 - s.x2) * 0.14;
      s.y2 += (s.y1 - s.y2) * 0.14;
      s.x3 += (s.x2 - s.x3) * 0.09;
      s.y3 += (s.y2 - s.y3) * 0.09;
      s.r += (targetR - s.r) * (s.hovered ? 0.14 : 0.11);
    }

    el.style.setProperty('--x1', `${s.x1.toFixed(1)}px`);
    el.style.setProperty('--y1', `${s.y1.toFixed(1)}px`);
    el.style.setProperty('--x2', `${s.x2.toFixed(1)}px`);
    el.style.setProperty('--y2', `${s.y2.toFixed(1)}px`);
    el.style.setProperty('--x3', `${s.x3.toFixed(1)}px`);
    el.style.setProperty('--y3', `${s.y3.toFixed(1)}px`);
    el.style.setProperty('--r1', `${s.r.toFixed(1)}px`);
    el.style.setProperty('--r2', `${(s.r * 0.82).toFixed(1)}px`);
    el.style.setProperty('--r3', `${(s.r * 0.62).toFixed(1)}px`);
    el.style.setProperty('--fill-alpha', `${Math.min(1, s.r / Math.max(1, maxR * 0.45)).toFixed(3)}`);

    const settled =
      !s.hovered && s.r < 0.4 && Math.abs(s.tx - s.x1) < 0.5 && Math.abs(s.ty - s.y1) < 0.5;
    if (!settled && (s.hovered || s.r >= 0.4)) {
      s.raf = requestAnimationFrame(stepLiquid);
    }
  };

  const handleWordmarkEnter = (e: React.PointerEvent<HTMLParagraphElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const s = liquidRef.current;
    s.tx = x;
    s.ty = y;
    if (s.r < 1) {
      s.x1 = s.x2 = s.x3 = x;
      s.y1 = s.y2 = s.y3 = y;
    }
    s.hovered = true;
    if (!s.raf) s.raf = requestAnimationFrame(stepLiquid);
  };

  const handleWordmarkMove = (e: React.PointerEvent<HTMLParagraphElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const s = liquidRef.current;
    s.tx = e.clientX - rect.left;
    s.ty = e.clientY - rect.top;
    s.hovered = true;
    if (!s.raf) s.raf = requestAnimationFrame(stepLiquid);
  };

  const handleWordmarkLeave = () => {
    const s = liquidRef.current;
    s.hovered = false;
    if (!s.raf) s.raf = requestAnimationFrame(stepLiquid);
  };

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
              width={38}
              height={38}
              loading="lazy"
              decoding="async"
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
        <p
          ref={wordmarkRef}
          className="footer__wordmark"
          onPointerEnter={handleWordmarkEnter}
          onPointerMove={handleWordmarkMove}
          onPointerLeave={handleWordmarkLeave}
        >
          <span className="footer__wordmark-outline">{siteContent.companyName}</span>
          <span className="footer__wordmark-fill">{siteContent.companyName}</span>
        </p>
        <svg
          className="footer__liquid-horizon"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          focusable="false"
        >
          {/* Back flat orange wave */}
          <path
            d="M0,120 C240,56 480,156 760,96 C1040,36 1260,118 1440,86 L1440,240 L0,240 Z"
            fill="var(--orange)"
          />
          <path
            d="M0,120 C240,56 480,156 760,96 C1040,36 1260,118 1440,86"
            fill="none"
            stroke="var(--paper)"
            strokeWidth="3"
          />

          {/* Front overlapping graphic ink horizon */}
          <path
            d="M0,164 C320,84 620,182 960,114 C1180,70 1340,128 1440,108 L1440,240 L0,240 Z"
            fill="var(--ink)"
          />
          <path
            d="M0,164 C320,84 620,182 960,114 C1180,70 1340,128 1440,108"
            fill="none"
            stroke="var(--orange)"
            strokeWidth="4"
          />
        </svg>
      </div>
    </footer>
  );
}
