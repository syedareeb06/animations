import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export function useHydrationSafeReducedMotion() {
  const prefersReduced = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated ? Boolean(prefersReduced) : false;
}
