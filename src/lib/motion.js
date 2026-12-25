import * as React from 'react';

export const easeOut = [0.22, 1, 0.36, 1];
export const easeSpring = { type: 'spring', stiffness: 420, damping: 32 };
export const duration = { fast: 0.14, base: 0.22, slow: 0.36 };

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useSizeMorph() {
  return { ref: React.useRef(null), style: {}, width: undefined, height: undefined };
}

export function useSlidingHighlight() {
  return {
    containerRef: React.useRef(null),
    highlightStyle: { opacity: 0 },
    indicatorStyle: { opacity: 0 },
    onItemEnter: () => {},
    onItemLeave: () => {},
    update: () => {}
  };
}
