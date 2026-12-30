import * as React from 'react';
import { useMotionValue } from 'motion/react';

export function usePointerPlane(
  resting?: { x?: number; y?: number },
  _reduced?: boolean | null
) {
  const x = useMotionValue(resting?.x ?? 0);
  const y = useMotionValue(resting?.y ?? 0);
  const opacity = useMotionValue(0.9);
  const ref = React.useRef<HTMLDivElement | null>(null);

  const plane = {
    ref,
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
      opacity.set(1);
    },
    onPointerEnter: () => opacity.set(1),
    onPointerLeave: () => {
      opacity.set(0.85);
      if (resting?.x !== undefined) x.set(resting.x);
      if (resting?.y !== undefined) y.set(resting.y);
    },
  };

  return { x, y, opacity, plane };
}
