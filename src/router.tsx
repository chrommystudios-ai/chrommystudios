import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { normalizePathname, RouterContext, useRouter } from './lib/router';

export function RouterProvider({
  initialPath = '/',
  children,
}: {
  initialPath?: string;
  children: ReactNode;
}) {
  const [path, setPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : normalizePathname(initialPath),
  );

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    if (/^(mailto:|tel:|https?:)/i.test(to)) {
      window.location.href = to;
      return;
    }

    const [rawPath = '', hashPart] = to.split('#');
    const targetPath = rawPath ? normalizePathname(rawPath) : normalizePathname(window.location.pathname);
    const fullUrl = hashPart ? `${targetPath}#${hashPart}` : targetPath;
    const currentNormalized = normalizePathname(window.location.pathname);

    if (targetPath !== currentNormalized || window.location.pathname !== targetPath) {
      window.history.pushState(null, '', fullUrl);
      setPath(targetPath);
    } else if (hashPart) {
      window.history.pushState(null, '', fullUrl);
    }

    if (hashPart) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function Link({
  href,
  onClick,
  children,
  ...rest
}: ComponentProps<'a'> & { href: string }) {
  const { navigate } = useRouter();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      /^(mailto:|tel:|https?:)/i.test(href)
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
