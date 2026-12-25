import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const inputVariants = cva(
  'flex h-9 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-1 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-50'
);

export const Input = React.forwardRef(function Input({ className, type = 'text', ...props }, ref) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(inputVariants(), className)}
      {...props}
    />
  );
});

export function InputCount({ value = 0, max, className, ...props }) {
  const len = typeof value === 'string' ? value.length : Number(value ?? 0);
  return (
    <span className={cn('text-[11px] tabular-nums text-slate-400', className)} {...props}>
      {max ? `${len}/${max}` : len}
    </span>
  );
}
