import * as React from 'react';
import { cn } from '@/lib/utils';

export function ButtonGroup({
  className,
  orientation = 'horizontal',
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { orientation?: 'horizontal' | 'vertical' }) {
  return (
    <div
      role="group"
      data-slot="button-group"
      className={cn(
        'inline-flex items-stretch',
        orientation === 'vertical' ? 'flex-col' : 'flex-row',
        '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px',
        className
      )}
      {...props}
    />
  );
}

export function ButtonGroupText({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('inline-flex items-center border border-input bg-muted px-2.5 text-xs font-medium text-muted-foreground', className)}
      {...props}
    />
  );
}

export function ButtonGroupSeparator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('w-px self-stretch bg-border', className)} {...props} />;
}

export default ButtonGroup;
