export const DURATION = 0.3;
export const DURATION_INSTANT = 0.14;
export const DURATION_FAST = 0.18;
export const DURATION_SLOW = 0.5;
export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT = [0.4, 0, 0.2, 1];
export const EASE_LINEAR = [0, 0, 1, 1];
export const SPRING_DEFAULT = { type: 'spring', stiffness: 360, damping: 30 };
export const SPRING_SNAPPY = { type: 'spring', stiffness: 480, damping: 34 };
export const SPRING_BOUNCY = { type: 'spring', stiffness: 320, damping: 20 };
export const SPRING_FLUID = { type: 'spring', stiffness: 280, damping: 28 };
export const spring = {
  fast: { type: 'spring', duration: 0.22, bounce: 0.1, exit: { duration: 0.14, ease: EASE_OUT } },
  moderate: { type: 'spring', duration: 0.34, bounce: 0.12, exit: { duration: 0.2, ease: EASE_OUT } },
  slow: { type: 'spring', duration: 0.48, bounce: 0.14, exit: { duration: 0.28, ease: EASE_OUT } },
};
