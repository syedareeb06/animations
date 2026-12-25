import * as React from 'react';
import { cn } from '@/lib/utils';

export const Progress = React.forwardRef(function Progress(
  { className, value = 0, max = 100, indicatorClassName, ...props },
  ref
) {
  const pct = Math.max(0, Math.min(100, (Number(value || 0) / Math.max(1, Number(max || 100))) * 100));
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn('relative h-2 w-full overflow-hidden rounded-full bg-slate-800', className)}
      {...props}
    >
      <div
        className={cn('h-full w-full flex-1 bg-sky-400 transition-all', indicatorClassName)}
        style={{ transform: `translateX(-${100 - pct}%)` }}
      />
    </div>
  );
});
