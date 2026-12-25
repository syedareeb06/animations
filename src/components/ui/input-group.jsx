import * as React from 'react';
import { cn } from '@/lib/utils';

export function InputGroup({ className, ...props }) {
  return (
    <div
      className={cn('flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100', className)}
      {...props}
    />
  );
}

export function InputGroupInput({ className, ...props }) {
  return (
    <input
      className={cn('min-w-0 flex-1 bg-transparent text-xs text-slate-100 placeholder:text-slate-500 outline-none border-0', className)}
      {...props}
    />
  );
}

export function InputGroupTextarea({ className, ...props }) {
  return (
    <textarea
      className={cn('min-w-0 flex-1 resize-none bg-transparent text-xs text-slate-100 placeholder:text-slate-500 outline-none border-0', className)}
      {...props}
    />
  );
}

export function InputGroupAddon({ className, align, ...props }) {
  return <div data-align={align} className={cn('flex items-center gap-1 text-slate-400', className)} {...props} />;
}

export function InputGroupText({ className, ...props }) {
  return <span className={cn('text-xs text-slate-400', className)} {...props} />;
}

export function InputGroupButton({ className, size, variant, ...props }) {
  return (
    <button
      type="button"
      className={cn('inline-flex items-center justify-center rounded-md px-2 py-1 text-xs font-medium text-slate-200 hover:bg-slate-800 border-0 bg-transparent cursor-pointer', className)}
      {...props}
    />
  );
}
