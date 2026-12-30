export const spring = {
  fast: { type: 'spring' as const, stiffness: 520, damping: 38, mass: 0.7, exit: { duration: 0.12 } },
  smooth: { type: 'spring' as const, stiffness: 280, damping: 28, mass: 0.9, exit: { duration: 0.18 } },
  bouncy: { type: 'spring' as const, stiffness: 420, damping: 22, mass: 0.8, exit: { duration: 0.16 } },
};
