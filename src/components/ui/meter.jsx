import { createContext, useContext } from 'react';
import { cn } from '@/lib/utils';

const MeterCtx = createContext(50);

export function Meter({ value = 50, min = 0, max = 100, className, children, ...props }) {
  const pct = Math.max(0, Math.min(100, ((value - min) / Math.max(1, max - min)) * 100));
  return (
    <MeterCtx.Provider value={pct}>
      <div role="meter" aria-valuenow={value} aria-valuemin={min} aria-valuemax={max} data-slot="meter" className={cn('flex w-full flex-col gap-1.5', className)} {...props}>
        {children}
      </div>
    </MeterCtx.Provider>
  );
}
export function MeterTrack({ className, children, ...props }) {
  return <div data-slot="meter-track" className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)} {...props}>{children}</div>;
}
export function MeterIndicator({ className, style, ...props }) {
  const pct = useContext(MeterCtx);
  return <div data-slot="meter-indicator" className={cn('h-full rounded-full bg-primary transition-all', className)} style={{ width: `${pct}%`, ...style }} {...props} />;
}
export function MeterLabel({ className, ...props }) {
  return <span data-slot="meter-label" className={cn('text-xs font-medium', className)} {...props} />;
}
export function MeterValue({ className, children, ...props }) {
  const pct = useContext(MeterCtx);
  return <span data-slot="meter-value" className={cn('text-xs tabular-nums text-muted-foreground', className)} {...props}>{children || `${Math.round(pct)}%`}</span>;
}
