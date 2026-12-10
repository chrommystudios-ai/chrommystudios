import { createContext, useContext } from 'react';

export const CANONICAL_ROUTES = [
  '/',
  '/web-development/',
  '/ad-generation/',
  '/about/',
  '/contact/',
] as const;

export type CanonicalRoute = (typeof CANONICAL_ROUTES)[number];

const CANONICAL_SET = new Set<string>(CANONICAL_ROUTES);

export function normalizePathname(rawPathname: string): string {
  const clean = rawPathname.split(/[?#]/)[0] || '/';
  if (clean === '/') return '/';
  const trimmed = clean.replace(/\/+$/, '');
  const withTrailing = `${trimmed}/`;
  if (CANONICAL_SET.has(withTrailing)) {
    return withTrailing;
  }
  return clean;
}

export interface RouterContextValue {
  path: string;
  navigate: (to: string) => void;
}

export const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}
