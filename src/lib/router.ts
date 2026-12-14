import { useEffect, useState } from 'react';
import { siteContent, type ServiceItem } from '../data/content';
import { stopSmoothScroll } from './smoothScroll';

export type AppRoute =
  | { page: 'home' }
  | { page: 'services' }
  | { page: 'service-detail'; service: ServiceItem };

export interface PendingNavigation {
  id: number;
  targetPath: string;
  targetHash: string;
  fullTarget: string;
  skipPushState: boolean;
}

type RoutePreloader = (path: string) => Promise<void>;
type TransitionRunner = (
  nav: PendingNavigation,
  commit: () => void,
  preload: (path: string) => Promise<void>,
) => void;

const NAVIGATE_EVENT = 'app:navigate';

let activeHashCleanup: (() => void) | null = null;
let routePreloader: RoutePreloader | null = null;
let transitionRunner: TransitionRunner | null = null;
let navCounter = 0;

let displayedPath: string =
  typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/';
let arrivedViaTransition = false;
let isTransitioning = false;

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function resolveRoute(pathname: string): AppRoute {
  const normalized = normalizePath(pathname);

  if (normalized === '/services') {
    return { page: 'services' };
  }

  if (normalized.startsWith('/services/')) {
    const slug = normalized.slice('/services/'.length);
    const service = siteContent.services.items.find((item) => item.slug === slug);
    if (service) {
      return { page: 'service-detail', service };
    }
  }

  return { page: 'home' };
}

export function registerRoutePreloader(preloader: RoutePreloader): () => void {
  routePreloader = preloader;
  return () => {
    if (routePreloader === preloader) {
      routePreloader = null;
    }
  };
}

export function registerTransitionRunner(runner: TransitionRunner): () => void {
  transitionRunner = runner;
  return () => {
    if (transitionRunner === runner) {
      transitionRunner = null;
    }
  };
}

export function setTransitionActive(active: boolean): void {
  isTransitioning = active;
}

export function isPageTransitionActive(): boolean {
  return isTransitioning;
}

export function getRouteRevealDelay(): number {
  if (!arrivedViaTransition) return 0;
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 0;
  }
  return 0.24;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function preloadTarget(path: string): Promise<void> {
  if (!routePreloader) return Promise.resolve();
  return routePreloader(path).catch(() => undefined);
}

function scrollToHash(hash: string, behavior: ScrollBehavior = 'smooth') {
  stopSmoothScroll();
  activeHashCleanup?.();
  activeHashCleanup = null;

  const id = hash.replace(/^#/, '');
  if (!id) return;

  if (id === 'home') {
    if (behavior === 'instant') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } else {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    return;
  }

  const scrollToTarget = (target: HTMLElement) => {
    if (behavior === 'instant') {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const immediate = document.getElementById(id);
  if (immediate) {
    scrollToTarget(immediate);
    return;
  }

  const root = document.getElementById('main') ?? document.body;
  const observer = new MutationObserver(() => {
    const target = document.getElementById(id);
    if (target) {
      cleanup();
      scrollToTarget(target);
    }
  });

  const timeoutId = window.setTimeout(() => {
    cleanup();
  }, 4000);

  const cleanup = () => {
    observer.disconnect();
    window.clearTimeout(timeoutId);
    if (activeHashCleanup === cleanup) {
      activeHashCleanup = null;
    }
  };

  activeHashCleanup = cleanup;
  observer.observe(root, { childList: true, subtree: true });
}

function commitNavigation(nav: PendingNavigation, viaTransition: boolean) {
  stopSmoothScroll();
  const currentUrl = `${normalizePath(window.location.pathname)}${window.location.hash}`;
  if (!nav.skipPushState && nav.fullTarget !== currentUrl) {
    window.history.pushState({}, '', nav.fullTarget);
  }

  displayedPath = nav.targetPath;
  arrivedViaTransition = viaTransition;
  window.dispatchEvent(new Event(NAVIGATE_EVENT));

  if (nav.targetHash) {
    // When arriving via full-screen transition, jump immediately while covered by the brush.
    scrollToHash(nav.targetHash, viaTransition ? 'instant' : 'smooth');
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
}

function runRouteNavigation(nav: PendingNavigation) {
  if (transitionRunner && !prefersReducedMotion()) {
    transitionRunner(
      nav,
      () => commitNavigation(nav, true),
      preloadTarget,
    );
    return;
  }

  commitNavigation(nav, false);
}

export function navigate(to: string) {
  if (typeof window === 'undefined') return;

  if (to.startsWith('mailto:') || to.startsWith('tel:') || to.startsWith('http')) {
    window.location.href = to;
    return;
  }

  const url = new URL(to, window.location.origin);
  const targetPath = normalizePath(url.pathname);
  const currentPath = displayedPath;
  const targetHash = url.hash;

  // If linking to a bare hash like "#contact" from a subpage, route to home first.
  const resolvedPath = to.startsWith('#') ? '/' : targetPath;
  const fullTarget = `${resolvedPath}${targetHash}`;

  // Same page with hash: smooth scroll without page transition overlay.
  if (resolvedPath === currentPath && !isTransitioning && targetHash) {
    if (window.location.hash !== targetHash || normalizePath(window.location.pathname) !== resolvedPath) {
      window.history.pushState({}, '', fullTarget);
    }
    arrivedViaTransition = false;
    window.dispatchEvent(new Event(NAVIGATE_EVENT));
    scrollToHash(targetHash, 'smooth');
    return;
  }

  // Same page without hash: scroll smoothly to top without page transition overlay.
  if (resolvedPath === currentPath && !isTransitioning && !targetHash) {
    stopSmoothScroll();
    if (window.location.hash) {
      window.history.pushState({}, '', resolvedPath);
      arrivedViaTransition = false;
      window.dispatchEvent(new Event(NAVIGATE_EVENT));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Cross-page navigation (or redirecting mid-transition): run spiral brush transition.
  const nav: PendingNavigation = {
    id: ++navCounter,
    targetPath: resolvedPath,
    targetHash,
    fullTarget,
    skipPushState: false,
  };

  runRouteNavigation(nav);
}

// Single global popstate listener so browser Back/Forward triggers the spiral transition cleanly.
let popstateBound = false;
function ensurePopstateListener() {
  if (popstateBound || typeof window === 'undefined') return;
  popstateBound = true;

  window.addEventListener('popstate', () => {
    const nextPath = normalizePath(window.location.pathname);
    const nextHash = window.location.hash;

    if (nextPath === displayedPath && !isTransitioning) {
      arrivedViaTransition = false;
      window.dispatchEvent(new Event(NAVIGATE_EVENT));
      if (nextHash) {
        scrollToHash(nextHash, 'smooth');
      }
      return;
    }

    const nav: PendingNavigation = {
      id: ++navCounter,
      targetPath: nextPath,
      targetHash: nextHash,
      fullTarget: `${nextPath}${nextHash}`,
      skipPushState: true,
    };

    runRouteNavigation(nav);
  });
}

export function useRoute(): AppRoute {
  const [pathname, setPathname] = useState(() => {
    if (typeof window !== 'undefined') {
      displayedPath = normalizePath(window.location.pathname);
    }
    return displayedPath;
  });

  useEffect(() => {
    ensurePopstateListener();

    const syncRoute = () => {
      setPathname(displayedPath);
    };

    window.addEventListener(NAVIGATE_EVENT, syncRoute);

    if (window.location.hash) {
      scrollToHash(window.location.hash, 'smooth');
    }

    return () => {
      window.removeEventListener(NAVIGATE_EVENT, syncRoute);
    };
  }, []);

  return resolveRoute(pathname);
}
