import { AnimatePresence, m, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { siteContent } from '../../data/content';
import { navigate, useRoute } from '../../lib/router';
import { MenuToggleIcon } from '../ui/menu-toggle-icon';
import './Navbar.css';

export function Navbar() {
  const route = useRoute();
  const isHomePage = route.page === 'home';
  const servicesNavHref =
    siteContent.navLinks.find((link) => link.sectionId === 'services')?.href ?? '/#services';

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollActiveHref, setScrollActiveHref] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const matching = siteContent.navLinks.find((link) => link.href.endsWith(window.location.hash));
      if (matching) return matching.href;
    }
    return siteContent.navLinks[0]?.href ?? '/#home';
  });
  const activeHref = isHomePage ? scrollActiveHref : servicesNavHref;
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const shouldAnimateRef = useRef(false);
  const scrollLockRef = useRef(false);
  const scrollTimerRef = useRef<number>(0);

  const movePill = useCallback((href: string, animate: boolean) => {
    const pill = pillRef.current;
    const tab = tabRefs.current[href];
    if (!pill || !tab) return;

    if (!animate) {
      const prev = pill.style.transition;
      pill.style.transition = 'none';
      pill.style.transform = `translateX(${tab.offsetLeft}px)`;
      pill.style.width = `${tab.offsetWidth}px`;
      void pill.offsetWidth;
      pill.style.transition = prev;
    } else {
      pill.style.transform = `translateX(${tab.offsetLeft}px)`;
      pill.style.width = `${tab.offsetWidth}px`;
    }
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      movePill(activeHref, shouldAnimateRef.current);
      shouldAnimateRef.current = true;
    });
    return () => cancelAnimationFrame(raf);
  }, [activeHref, movePill]);

  useEffect(() => {
    const handleResize = () => movePill(activeHref, false);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeHref, movePill]);

  useEffect(() => {
    if (!isHomePage) return undefined;

    if (window.location.hash) {
      scrollLockRef.current = true;
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        scrollLockRef.current = false;
      }, 900);
    }

    let rafId = 0;

    const unlockScroll = () => {
      scrollLockRef.current = false;
      window.clearTimeout(scrollTimerRef.current);
    };

    const syncActiveSection = () => {
      rafId = 0;
      if (scrollLockRef.current) return;

      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 68;
      const probeY = headerHeight + window.innerHeight * 0.25;
      const atTop = window.scrollY <= 24;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      let matched = siteContent.navLinks[0];

      if (!atTop) {
        if (atBottom) {
          matched = siteContent.navLinks[siteContent.navLinks.length - 1] ?? matched;
        } else {
          for (const link of siteContent.navLinks) {
            const el = document.getElementById(link.sectionId);
            if (!el) continue;
            if (el.getBoundingClientRect().top <= probeY) {
              matched = link;
            }
          }
        }
      }

      if (!matched) return;

      setScrollActiveHref((prev) => (prev === matched.href ? prev : matched.href));

      const targetUrl = matched.sectionId === 'home' ? '/' : `/#${matched.sectionId}`;
      const currentUrl = `${window.location.pathname}${window.location.hash}`;
      if (currentUrl !== targetUrl) {
        window.history.replaceState(window.history.state, '', targetUrl);
      }
    };

    const scheduleSync = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncActiveSection);
      }
    };

    // Wait for lazy home sections to mount before initial sync
    const mainEl = document.getElementById('main') ?? document.body;
    const mutObserver = new MutationObserver(() => {
      scheduleSync();
    });
    mutObserver.observe(mainEl, { childList: true, subtree: true });

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('scrollend', unlockScroll);
    window.addEventListener('wheel', unlockScroll, { passive: true });
    window.addEventListener('touchstart', unlockScroll, { passive: true });

    if (!window.location.hash) {
      scheduleSync();
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      mutObserver.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('scrollend', unlockScroll);
      window.removeEventListener('wheel', unlockScroll);
      window.removeEventListener('touchstart', unlockScroll);
      window.clearTimeout(scrollTimerRef.current);
    };
  }, [isHomePage]);

  useEffect(() => {
    if (!menuOpen) return;

    const focusables = mobileNavRef.current?.querySelectorAll<HTMLElement>('a, button');
    focusables?.[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, navHref?: string) => {
    e.preventDefault();
    if (navHref) {
      scrollLockRef.current = true;
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        scrollLockRef.current = false;
      }, 900);
      setScrollActiveHref(navHref);
    }
    setMenuOpen(false);
    navigate(href);
  };

  const contactNavHref =
    siteContent.navLinks.find((link) => link.sectionId === 'contact')?.href ?? '/#contact';
  const homeNavHref = siteContent.navLinks[0]?.href ?? '/#home';

  return (
    <MotionConfig reducedMotion="user">
      <header ref={headerRef} className="site-header">
        <div className="container nav-bar">
          <a
            className="nav-brand-pill"
            href="/"
            onClick={(e) => handleLinkClick(e, '/', homeNavHref)}
          >
            <m.img
              className="nav-brand__logo"
              src={siteContent.logo.src}
              alt={siteContent.logo.alt}
              width={38}
              height={38}
              initial={{ opacity: 0, scale: 0.7, rotate: -35 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <m.span
              className="nav-brand__name"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>{siteContent.companyName}</span>
              <svg
                className="nav-brand__brush"
                viewBox="0 0 200 14"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2,4.5 C46,1.4 118,1.2 197,3.3 C199.2,3.4 199.4,5.2 196.4,5.4 C121,3.5 48,4.0 3.4,6.6 C0.6,6.7 0.2,4.6 2,4.5 Z"
                  fill="var(--ink)"
                />
                <path
                  d="M9,10.1 C64,7.5 133,7.9 190,9.7 C192.2,9.8 192,11.7 189.2,11.8 C131,10.0 64,9.9 10.4,12.2 C7.4,12.3 6.8,10.2 9,10.1 Z"
                  fill="var(--orange)"
                />
              </svg>
            </m.span>
          </a>

          <m.nav
            className="nav-pill"
            aria-label="Primary"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <span ref={pillRef} className="nav-pill__indicator" aria-hidden="true" />
            {siteContent.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  ref={(el) => {
                    tabRefs.current[link.href] = el;
                  }}
                  className="nav-pill__item"
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  data-active={isActive ? 'true' : 'false'}
                  onClick={(e) => handleLinkClick(e, link.href, link.href)}
                >
                  {link.label}
                </a>
              );
            })}
          </m.nav>

          <m.div
            className="nav-actions"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <a
              className="nav-cta"
              href="/#contact"
              onClick={(e) => handleLinkClick(e, '/#contact', contactNavHref)}
            >
              {siteContent.navCta.label}
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className="nav-hamburger"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <MenuToggleIcon open={menuOpen} duration={450} width={28} height={28} />
            </button>
          </m.div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <m.nav
              ref={mobileNavRef}
              className="mobile-nav"
              id="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-nav__panel">
                {siteContent.navLinks.map((link, index) => (
                  <m.a
                    key={link.href}
                    className="mobile-nav__link"
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.href)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {link.label}
                  </m.a>
                ))}
                <a
                  className="mobile-nav__cta"
                  href="/#contact"
                  onClick={(e) => handleLinkClick(e, '/#contact', contactNavHref)}
                >
                  {siteContent.navCta.label}
                </a>
              </div>
            </m.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
