import * as React from 'react';
import { cn } from '@/lib/utils';

export const Avatar = React.forwardRef(function Avatar({ className, ...props }, ref) {
  return (
    <span
      ref={ref}
      className={cn('relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full bg-slate-800', className)}
      {...props}
    />
  );
});

export const AvatarImage = React.forwardRef(function AvatarImage({ className, src, alt = '', ...props }, ref) {
  const [failed, setFailed] = React.useState(false);
  if (!src || failed) return null;
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={cn('aspect-square h-full w-full object-cover', className)}
      {...props}
    />
  );
});

export const AvatarFallback = React.forwardRef(function AvatarFallback({ className, ...props }, ref) {
  return (
    <span
      ref={ref}
      className={cn('flex h-full w-full items-center justify-center rounded-full bg-slate-800 text-xs font-medium text-slate-200', className)}
      {...props}
    />
  );
});

export const AvatarGroup = React.forwardRef(function AvatarGroup({ className, ...props }, ref) {
  return <div ref={ref} className={cn('flex -space-x-2 items-center', className)} {...props} />;
});

export const AvatarGroupCount = React.forwardRef(function AvatarGroupCount({ className, ...props }, ref) {
  return (
    <span
      ref={ref}
      className={cn('relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-slate-950 bg-slate-800 text-[11px] font-semibold text-slate-200', className)}
      {...props}
    />
  );
});
