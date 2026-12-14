import { useEffect } from 'react';

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

/**
 * Drives the scroll-linked curtain-lift footer reveal:
 * - As the bottom of `<main>` enters the viewport, `<main>` subtly scales inward
 *   and rounds its bottom corners while lifting off the sticky `.site-footer` underneath.
 * - Inside `.site-footer`, `.footer__top` & `.footer__copy` glide smoothly into place
 *   with parallax, and `.footer__visual` rises cleanly up on the final stretch of scroll.
 * - Zero React state updates per scroll frame; automatically falls back on reduced motion
 *   or extra-short viewports where the footer exceeds viewport height.
 */
export function useFooterReveal(routeKey: string) {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>('.footer-reveal-stage');
    const main = document.getElementById('main');
    if (!stage || !main) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;
    let rafId = 0;

    const clearStyles = () => {
      main.style.transform = '';
      main.style.borderBottomLeftRadius = '';
      main.style.borderBottomRightRadius = '';
      main.dataset.footerCurtain = 'idle';

      const footer = stage.querySelector<HTMLElement>('.site-footer');
      if (!footer) return;
      footer.dataset.revealSticky = 'false';

      const top = footer.querySelector<HTMLElement>('.footer__top');
      const copy = footer.querySelector<HTMLElement>('.footer__copy');
      const visual = footer.querySelector<HTMLElement>('.footer__visual');
      if (top) {
        top.style.transform = '';
        top.style.opacity = '';
      }
      if (copy) {
        copy.style.transform = '';
        copy.style.opacity = '';
      }
      if (visual) {
        visual.style.transform = '';
        visual.style.opacity = '';
      }
    };

    const sync = () => {
      rafId = 0;
      const footer = stage.querySelector<HTMLElement>('.site-footer');
      if (!footer) return;

      if (reducedMotion) {
        clearStyles();
        return;
      }

      const vh = window.innerHeight || 1;
      const vw = window.innerWidth || 1440;
      const footerH = footer.offsetHeight;

      // Only enable sticky reveal when the footer fits comfortably in the viewport
      // so users on extra-short windows can always scroll to see every footer link.
      const canStick = footerH > 0 && footerH <= vh - 56;
      footer.dataset.revealSticky = canStick ? 'true' : 'false';

      const mainRect = main.getBoundingClientRect();
      const uncovered = vh - mainRect.bottom;

      if (!canStick || uncovered <= 0.5) {
        main.style.transform = '';
        main.style.borderBottomLeftRadius = '';
        main.style.borderBottomRightRadius = '';
        main.dataset.footerCurtain = 'idle';

        const top = footer.querySelector<HTMLElement>('.footer__top');
        const copy = footer.querySelector<HTMLElement>('.footer__copy');
        const visual = footer.querySelector<HTMLElement>('.footer__visual');

        if (!canStick) {
          if (top) {
            top.style.transform = '';
            top.style.opacity = '';
          }
          if (copy) {
            copy.style.transform = '';
            copy.style.opacity = '';
          }
          if (visual) {
            visual.style.transform = '';
            visual.style.opacity = '';
          }
        } else {
          if (top) {
            top.style.transform = 'translate3d(0, -34px, 0) scale(0.975)';
            top.style.opacity = '0.2';
          }
          if (copy) {
            copy.style.transform = 'translate3d(0, -20px, 0)';
            copy.style.opacity = '0.15';
          }
          if (visual) {
            visual.style.transform = 'translate3d(0, 96px, 0)';
            visual.style.opacity = '0';
          }
        }
        return;
      }

      const p = Math.max(0, Math.min(1, uncovered / Math.max(1, footerH)));
      const isMobile = vw < 768;

      // 1. Main page curtain: rounds bottom corners & subtly pulls edges inward as it lifts
      const maxRadius = isMobile ? 20 : 30;
      const minScale = isMobile ? 0.968 : 0.962;
      const radius = maxRadius * easeOutCubic(Math.min(1, p * 1.4));
      const scale = 1 - (1 - minScale) * easeOutCubic(p);

      main.dataset.footerCurtain = 'active';
      main.style.transform = `scale(${scale.toFixed(4)})`;
      main.style.borderBottomLeftRadius = `${radius.toFixed(1)}px`;
      main.style.borderBottomRightRadius = `${radius.toFixed(1)}px`;

      // 2. Footer top columns & copyright: soft parallax descent & fade-in behind lifting curtain
      const top = footer.querySelector<HTMLElement>('.footer__top');
      const copy = footer.querySelector<HTMLElement>('.footer__copy');
      const visual = footer.querySelector<HTMLElement>('.footer__visual');

      const topEase = easeOutCubic(p);
      if (top) {
        const y = -34 * (1 - topEase);
        const s = 0.975 + 0.025 * topEase;
        const op = 0.2 + 0.8 * Math.min(1, p * 1.55);
        top.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
        top.style.opacity = op.toFixed(3);
      }

      if (copy) {
        const copyEase = easeOutCubic(Math.max(0, Math.min(1, (p - 0.15) / 0.85)));
        const y = -20 * (1 - copyEase);
        const op = 0.15 + 0.85 * copyEase;
        copy.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        copy.style.opacity = op.toFixed(3);
      }

      // 3. Footer bottom visual (wordmark + horizon): rises smoothly into view on the final stretch
      if (visual) {
        const visualP = Math.max(0, Math.min(1, (p - 0.28) / 0.72));
        const visualEase = easeOutCubic(visualP);
        const y = 96 * (1 - visualEase);
        const op = Math.min(1, easeOutCubic(Math.min(1, visualP * 1.45)));
        visual.style.transform = y < 0.2 ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y.toFixed(2)}px, 0)`;
        visual.style.opacity = op.toFixed(3);
      }
    };

    const scheduleSync = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(sync);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      scheduleSync();
    };

    // Observe lazy Footer mounting and height changes
    const resizeObserver = new ResizeObserver(scheduleSync);
    resizeObserver.observe(stage);
    resizeObserver.observe(main);

    const mutationObserver = new MutationObserver(() => {
      const footer = stage.querySelector<HTMLElement>('.site-footer');
      if (footer) {
        resizeObserver.observe(footer);
      }
      scheduleSync();
    });
    mutationObserver.observe(stage, { childList: true });

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    sync();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
      clearStyles();
    };
  }, [routeKey]);
}
