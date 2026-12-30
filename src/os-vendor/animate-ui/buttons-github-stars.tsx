'use client';
import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Code2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function GitHubStarsButton({
  className,
  initialCount = 14200,
}: {
  className?: string;
  initialCount?: number;
}) {
  const [starred, setStarred] = React.useState(false);
  const [burst, setBurst] = React.useState(0);
  const count = initialCount + (starred ? 1 : 0);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      onClick={() => {
        setStarred((s) => !s);
        setBurst((b) => b + 1);
      }}
      className={cn(
        'relative inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-accent cursor-pointer',
        starred && 'border-amber-400/50 bg-amber-500/10',
        className
      )}
    >
      <Code2 className="h-3.5 w-3.5 opacity-80" />
      <span>GitHub Stars</span>
      <span className="inline-flex items-center gap-1 rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] tabular-nums">
        <Star
          className={cn(
            'h-3 w-3 transition-colors',
            starred ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground'
          )}
        />
        {count.toLocaleString()}
      </span>
      <AnimatePresence>
        {starred && burst > 0 && (
          <motion.span
            key={burst}
            initial={{ opacity: 1, scale: 0.6, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pointer-events-none absolute right-3 -top-1 text-amber-400 text-xs"
          >
            +1 ★
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
export default GitHubStarsButton;
