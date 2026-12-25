import * as React from 'react';
import { cn } from '@/lib/utils';

const ProgressCtx = React.createContext({ value: 0, max: 100 });

export const Progress = React.forwardRef(function Progress(
  { className, value = 0, max = 100, indicatorClassName, children, ...props },
  ref
) {
  const numVal = Number(value ?? 0);
  const numMax = Math.max(1, Number(max ?? 100));
  const pct = Math.max(0, Math.min(100, (numVal / numMax) * 100));

  if (children) {
    return (
      <ProgressCtx.Provider value={{ value: numVal, max: numMax }}>
        <div
          ref={ref}
          role="progressbar"
          aria-valuenow={numVal}
          aria-valuemin={0}
          aria-valuemax={numMax}
          className={cn('flex w-full flex-col gap-1.5', className)}
          {...props}
        >
          {children}
        </div>
      </ProgressCtx.Provider>
    );
  }

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuenow={numVal}
      aria-valuemin={0}
      aria-valuemax={numMax}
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

export function ProgressTrack({ className, children, ...props }) {
  return (
    <div className={cn('relative h-2 w-full overflow-hidden rounded-full bg-slate-800', className)} {...props}>
      {children}
    </div>
  );
}

export function ProgressIndicator({ className, style, ...props }) {
  const { value, max } = React.useContext(ProgressCtx);
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  return (
    <div
      className={cn('h-full bg-sky-400 transition-all', className)}
      style={{ width: `${pct}%`, ...style }}
      {...props}
    />
  );
}

export function ProgressLabel({ className, ...props }) {
  return <span className={cn('text-xs font-medium text-slate-200', className)} {...props} />;
}

export function ProgressValue({ className, children, ...props }) {
  const { value, max } = React.useContext(ProgressCtx);
  const pct = Math.round(Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100)));
  return (
    <span className={cn('text-xs tabular-nums text-slate-400', className)} {...props}>
      {children ?? `${pct}%`}
    </span>
  );
}
