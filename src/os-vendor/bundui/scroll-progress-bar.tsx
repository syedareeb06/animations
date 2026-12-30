'use client';

import { motion, useScroll, useSpring } from 'motion/react';

export default function ScrollProgressBar({ type = 'bar' }: { type?: 'bar' | 'circle' }) {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  if (type === 'circle') {
    return (
      <div className="flex items-center justify-center p-4">
        <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="4" className="text-muted/30" />
          <motion.circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-primary"
            strokeLinecap="round"
            style={{ pathLength: smooth }}
          />
        </svg>
      </div>
    );
  }

  return (
    <motion.div
      className="h-1.5 w-full origin-left rounded-full bg-primary"
      style={{ scaleX: smooth }}
    />
  );
}
