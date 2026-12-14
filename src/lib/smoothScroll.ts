import { isIntroActive } from './introState';
import { isPageTransitionActive } from './router';

const DAMPING = 9.5;
const STOP_THRESHOLD_PX = 0.35;
const MAX_DT_SEC = 0.05;
const LINE_HEIGHT_PX = 18;
const MAX_WHEEL_STEP_PX = 240;

const KEYBOARD_SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

let cancelActiveGlide: (() => void) | null = null;

export function stopSmoothScroll(): void {
  cancelActiveGlide?.();
}

function canScrollContainer(el: HTMLElement | null, deltaY: number): boolean {
  let node = el;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable = overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay';
    if (isScrollable && node.scrollHeight > node.clientHeight + 1) {
      const atTop = node.scrollTop <= 0;
      const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

function normalizeWheelDelta(e: WheelEvent): number {
  let delta = e.deltaY;
  if (e.deltaMode === WheelEvent.DOM_DELTA_LINE) {
    delta *= LINE_HEIGHT_PX;
  } else if (e.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    delta *= window.innerHeight * 0.85;
  }
  return Math.max(-MAX_WHEEL_STEP_PX, Math.min(MAX_WHEEL_STEP_PX, delta));
}

/**
 * Enables silky, frame-rate-independent smooth wheel scrolling while leaving
 * touch gestures, scrollbar dragging, keyboard scrolling, nested scroll areas,
 * browser zoom, and prefers-reduced-motion completely native.
 */
export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => undefined;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;

  let rafId = 0;
  let lastTime = 0;
  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let active = false;

  const getMaxScroll = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const stop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    active = false;
    currentY = window.scrollY;
    targetY = window.scrollY;
  };

  cancelActiveGlide = stop;

  const tick = (now: number) => {
    rafId = 0;
    if (!active || reducedMotion || isPageTransitionActive() || isIntroActive()) {
      stop();
      return;
    }

    const dt = Math.min(MAX_DT_SEC, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    const maxScroll = getMaxScroll();
    targetY = Math.max(0, Math.min(maxScroll, targetY));

    const alpha = 1 - Math.exp(-DAMPING * dt);
    currentY += (targetY - currentY) * alpha;

    if (Math.abs(targetY - currentY) <= STOP_THRESHOLD_PX) {
      currentY = targetY;
      window.scrollTo({ top: currentY, behavior: 'instant' });
      active = false;
      return;
    }

    window.scrollTo({ top: currentY, behavior: 'instant' });
    rafId = requestAnimationFrame(tick);
  };

  const onWheel = (e: WheelEvent) => {
    if (
      reducedMotion ||
      e.defaultPrevented ||
      e.ctrlKey ||
      e.metaKey ||
      isPageTransitionActive() ||
      isIntroActive()
    ) {
      return;
    }

    // Preserve horizontal wheel / trackpad pan gestures without hijacking vertical scroll.
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      return;
    }

    const delta = normalizeWheelDelta(e);
    if (Math.abs(delta) < 0.01) return;

    if (canScrollContainer(e.target as HTMLElement | null, delta)) {
      return;
    }

    const maxScroll = getMaxScroll();
    if (maxScroll <= 0) return;

    e.preventDefault();

    if (!active) {
      currentY = window.scrollY;
      targetY = window.scrollY;
      active = true;
      lastTime = performance.now();
    }

    targetY = Math.max(0, Math.min(maxScroll, targetY + delta));

    if (!rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (KEYBOARD_SCROLL_KEYS.has(e.key)) {
      stop();
    }
  };

  const onMotionChange = (e: MediaQueryListEvent) => {
    reducedMotion = e.matches;
    if (reducedMotion) stop();
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('pointerdown', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  window.addEventListener('keydown', onKeyDown, { passive: true });
  window.addEventListener('resize', stop, { passive: true });
  reducedMotionQuery.addEventListener('change', onMotionChange);

  return () => {
    stop();
    if (cancelActiveGlide === stop) {
      cancelActiveGlide = null;
    }
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('pointerdown', stop);
    window.removeEventListener('touchstart', stop);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('resize', stop);
    reducedMotionQuery.removeEventListener('change', onMotionChange);
  };
}
