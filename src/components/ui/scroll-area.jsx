import * as React from 'react';
import { cn } from '@/lib/utils';

export const ScrollArea = React.forwardRef(function ScrollArea({ className, children, ...props }, ref) {
  return (
    <div ref={ref} className={cn('relative overflow-auto', className)} {...props}>
      {children}
    </div>
  );
});

export const ScrollBar = React.forwardRef(function ScrollBar({ className, ...props }, ref) {
  return <div ref={ref} className={cn('hidden', className)} {...props} />;
});
