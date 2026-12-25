import * as React from 'react';
import { cn } from '@/lib/utils';

export function Group({ className, orientation = 'horizontal', ...props }) {
  return (
    <div
      role="group"
      className={cn(
        'inline-flex',
        orientation === 'vertical' ? 'flex-col' : 'flex-row items-center',
        className
      )}
      {...props}
    />
  );
}

export function GroupSeparator({ className, orientation = 'vertical', ...props }) {
  return (
    <span
      className={cn('shrink-0 bg-slate-700', orientation === 'vertical' ? 'h-4 w-px' : 'h-px w-full', className)}
      {...props}
    />
  );
}

export function GroupText({ className, render, children, ...props }) {
  if (render && React.isValidElement(render)) {
    return React.cloneElement(render, { className: cn('inline-flex items-center px-2 text-xs text-slate-300', className), ...props }, children);
  }
  return <span className={cn('inline-flex items-center px-2 text-xs text-slate-300', className)} {...props}>{children}</span>;
}
