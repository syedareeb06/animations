import { useMemo } from 'react';

export function usePathname() {
  return typeof window !== 'undefined' ? window.location.pathname : '/';
}

export function useSearchParams() {
  return useMemo(() => new URLSearchParams(typeof window !== 'undefined' ? window.location.search : ''), []);
}

export function useParams() {
  return {};
}

export function useRouter() {
  return {
    push: () => {},
    replace: () => {},
    refresh: () => {},
    back: () => {},
    forward: () => {},
    prefetch: () => Promise.resolve(),
  };
}

export function redirect() {}
export function notFound() {}
