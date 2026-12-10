import { AnimatePresence, m, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { siteContent } from '../../data/content';
import { MenuToggleIcon } from '../ui/menu-toggle-icon';
import './Navbar.css';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(siteContent.navLinks[0]?.href ?? '#home');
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
    const observed = new Set<HTMLElement>();

    const unlockScroll = () => {
      scrollLockRef.current = false;
      window.clearTimeout(scrollTimerRef.current);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollLockRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    const observeSections = () => {
      let allFound = true;
      for (const link of siteContent.navLinks) {
        const el = document.querySelector<HTMLElement>(link.href);
        if (el) {
          if (!observed.has(el)) {
            observed.add(el);
            observer.observe(el);
          }
        } else {
          allFound = false;
        }
      }
      return allFound;
    };

    let mutObserver: MutationObserver | undefined;
    if (!observeSections()) {
      const mainEl = document.getElementById('main') ?? document.body;
      mutObserver = new MutationObserver(() => {
        if (observeSections()) {
          mutObserver?.disconnect();
        }
      });
      mutObserver.observe(mainEl, { childList: true, subtree: true });
    }

    window.addEventListener('scrollend', unlockScroll);
    window.addEventListener('wheel', unlockScroll, { passive: true });
    window.addEventListener('touchstart', unlockScroll, { passive: true });

    return () => {
      mutObserver?.disconnect();
      observer.disconnect();
      window.removeEventListener('scrollend', unlockScroll);
      window.removeEventListener('wheel', unlockScroll);
      window.removeEventListener('touchstart', unlockScroll);
      window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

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

  const handleLinkClick = (href?: string) => {
    if (href) {
      scrollLockRef.current = true;
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        scrollLockRef.current = false;
      }, 900);
      setActiveHref(href);
    }
    setMenuOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <header ref={headerRef} className="site-header">
        <div className="container nav-bar">
          <a className="nav-brand-pill" href="#home" onClick={() => handleLinkClick('#home')}>
            <m.img
              className="nav-brand__logo"
              src={siteContent.logo.src}
              alt={siteContent.logo.alt}
              width={38}
              height={38}
              decoding="async"
              fetchPriority="high"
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
              {siteContent.companyName}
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
                  onClick={() => handleLinkClick(link.href)}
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
            <a className="nav-cta" href={siteContent.navCta.href} onClick={() => handleLinkClick('#contact')}>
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
              initial={{ y: -8, clipPath: 'inset(0 0 100% 0 round 22px)' }}
              animate={{ y: 0, clipPath: 'inset(0 0 0% 0 round 22px)' }}
              exit={{ y: -8, clipPath: 'inset(0 0 100% 0 round 22px)' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-nav__panel">
                {siteContent.navLinks.map((link, index) => (
                  <m.a
                    key={link.href}
                    className="mobile-nav__link"
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {link.label}
                  </m.a>
                ))}
                <a className="mobile-nav__cta" href={siteContent.navCta.href} onClick={() => handleLinkClick('#contact')}>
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
