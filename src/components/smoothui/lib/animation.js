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
export const LOOP_REPEAT_DELAY = {
  progress: 0.35,
  pulse: 0.2,
  shimmer: 0.4,
  default: 0.3,
};
export function loopTransition(base, repeatDelay = 0.3) {
  return { ...base, repeat: Infinity, repeatDelay };
}
export const LOOP_CLASS = 'motion-safe:animate-pulse';
export const PRESS_SCALE = 0.96;
export const PRESS_TRANSITION = { type: 'spring', stiffness: 500, damping: 32 };
export function useLoopInView() {
  return true;
}
export const OVERLAY_ENTER_INITIAL = { opacity: 0, scale: 0.96, y: 6 };
export const OVERLAY_ENTER = { opacity: 1, scale: 1, y: 0 };
export const OVERLAY_EXIT = { opacity: 0, scale: 0.97, y: 4 };
export const OVERLAY_TRANSITION = { duration: 0.2, ease: EASE_OUT };
