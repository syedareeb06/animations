import { useReducedMotion } from 'motion/react';

export function ReducedMotionConfig({ children }) {
  return children;
}

export function useShouldReduceMotion() {
  return Boolean(useReducedMotion());
}

export function useTempoTransition(transition) {
  return transition;
}

export const blur = {
  sm: 'blur(4px)',
  md: 'blur(8px)',
  lg: 'blur(12px)',
};

export const ease = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.4, 0, 0.2, 1],
};

export const motionTokens = {
  scale: {
    press: 0.96,
    icon: 0.82,
  },
  blur: {
    icon: 'blur(4px)',
  },
  rotate: {
    icon: 90,
  },
  spring: {
    press: { type: 'spring', stiffness: 450, damping: 30 },
  },
  transition: {
    swap: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
    spin: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};
