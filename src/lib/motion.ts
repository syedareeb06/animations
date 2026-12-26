import { useRef } from 'react';

export const easeOut = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useSizeMorph<T extends HTMLElement>(_opts?: unknown) {
  return useRef<T | null>(null);
}
