import { useEffect, useState } from 'react';
import { siteContent, type ServiceItem } from '../data/content';

export type AppRoute =
  | { page: 'home' }
  | { page: 'services' }
  | { page: 'service-detail'; service: ServiceItem };

const NAVIGATE_EVENT = 'app:navigate';
let activeHashCleanup: (() => void) | null = null;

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

function scrollToHash(hash: string) {
  activeHashCleanup?.();
  activeHashCleanup = null;

  const id = hash.replace(/^#/, '');
  if (!id) return;

  if (id === 'home') {
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    return;
  }

  const scrollToTarget = (target: HTMLElement) => {
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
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

export function navigate(to: string) {
  if (typeof window === 'undefined') return;

  if (to.startsWith('mailto:') || to.startsWith('tel:') || to.startsWith('http')) {
    window.location.href = to;
    return;
  }

  const url = new URL(to, window.location.origin);
  const targetPath = normalizePath(url.pathname);
  const currentPath = normalizePath(window.location.pathname);
  const targetHash = url.hash;

  // If linking to a bare hash like "#contact" from a subpage, route to home first.
  const resolvedPath = to.startsWith('#') ? '/' : targetPath;
  const fullTarget = `${resolvedPath}${targetHash}`;

  if (resolvedPath === currentPath && targetHash) {
    if (window.location.hash !== targetHash) {
      window.history.pushState({}, '', fullTarget);
    }
    window.dispatchEvent(new Event(NAVIGATE_EVENT));
    scrollToHash(targetHash);
    return;
  }

  if (resolvedPath === currentPath && !targetHash && resolvedPath === '/') {
    if (window.location.hash) {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new Event(NAVIGATE_EVENT));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (fullTarget !== `${currentPath}${window.location.hash}`) {
    window.history.pushState({}, '', fullTarget);
  }
  window.dispatchEvent(new Event(NAVIGATE_EVENT));

  if (targetHash) {
    scrollToHash(targetHash);
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
}

export function useRoute(): AppRoute {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );

  useEffect(() => {
    const syncRoute = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener(NAVIGATE_EVENT, syncRoute);

    if (window.location.hash) {
      scrollToHash(window.location.hash);
    }

    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('app:navigate', syncRoute);
    };
  }, []);

  return resolveRoute(pathname);
}
