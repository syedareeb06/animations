import * as React from 'react';
import { cn } from '@/lib/utils';

export const Card = React.forwardRef(function Card({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn('rounded-xl border border-slate-700/70 bg-slate-900/90 text-slate-100 shadow-sm', className)}
      {...props}
    />
  );
});

export const CardHeader = React.forwardRef(function CardHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn('flex flex-col space-y-1.5 p-4', className)} {...props} />;
});

export const CardTitle = React.forwardRef(function CardTitle({ className, ...props }, ref) {
  return <h3 ref={ref} className={cn('font-semibold leading-none tracking-tight m-0', className)} {...props} />;
});

export const CardDescription = React.forwardRef(function CardDescription({ className, ...props }, ref) {
  return <p ref={ref} className={cn('text-xs text-slate-400 m-0', className)} {...props} />;
});

export const CardContent = React.forwardRef(function CardContent({ className, ...props }, ref) {
  return <div ref={ref} className={cn('p-4 pt-0', className)} {...props} />;
});

export const CardFooter = React.forwardRef(function CardFooter({ className, ...props }, ref) {
  return <div ref={ref} className={cn('flex items-center p-4 pt-0', className)} {...props} />;
});

export const CardAction = React.forwardRef(function CardAction({ className, ...props }, ref) {
  return <div ref={ref} className={cn('ml-auto flex items-center gap-1', className)} {...props} />;
});

export const CardPanel = CardContent;
export const CardFrame = Card;
export const CardFrameHeader = CardHeader;
export const CardFrameTitle = CardTitle;
export const CardFrameDescription = CardDescription;
export const CardFrameFooter = CardFooter;

export function CardFrameAction({ className, ...props }) {
  return <div data-slot="card-frame-action" className={cn('ml-auto flex items-center gap-1', className)} {...props} />;
}
