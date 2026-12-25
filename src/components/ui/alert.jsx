import * as React from 'react';
import { cn } from '@/lib/utils';

export const Alert = React.forwardRef(function Alert({ className, variant = 'default', ...props }, ref) {
  return (
    <div
      ref={ref}
      role="alert"
      className={cn(
        'relative w-full rounded-lg border p-3 text-xs',
        variant === 'destructive'
          ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
          : variant === 'info'
            ? 'border-sky-500/40 bg-sky-500/10 text-sky-200'
            : variant === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              : variant === 'warning'
                ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                : 'border-slate-700 bg-slate-900 text-slate-100',
        className
      )}
      {...props}
    />
  );
});

export const AlertTitle = React.forwardRef(function AlertTitle({ className, ...props }, ref) {
  return <h5 ref={ref} className={cn('mb-1 font-semibold leading-none tracking-tight m-0', className)} {...props} />;
});

export const AlertDescription = React.forwardRef(function AlertDescription({ className, ...props }, ref) {
  return <div ref={ref} className={cn('text-xs opacity-90', className)} {...props} />;
});

export const AlertAction = React.forwardRef(function AlertAction({ className, ...props }, ref) {
  return <div ref={ref} className={cn('mt-2 flex items-center gap-2', className)} {...props} />;
});
