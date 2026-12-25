import { cn } from '@/lib/utils';

export function Frame({ className, ...props }) {
  return <div data-slot="frame" className={cn('relative flex flex-col rounded-2xl border border-border bg-muted/40 p-1', className)} {...props} />;
}
export function FramePanel({ className, ...props }) {
  return <div data-slot="frame-panel" className={cn('relative rounded-xl border border-border bg-card p-3 text-card-foreground shadow-xs', className)} {...props} />;
}
export function FrameHeader({ className, ...props }) {
  return <div data-slot="frame-header" className={cn('flex flex-col gap-0.5 px-3 py-2', className)} {...props} />;
}
export function FrameTitle({ className, ...props }) {
  return <div data-slot="frame-title" className={cn('text-xs font-semibold', className)} {...props} />;
}
export function FrameDescription({ className, ...props }) {
  return <div data-slot="frame-description" className={cn('text-[11px] text-muted-foreground', className)} {...props} />;
}
export function FrameFooter({ className, ...props }) {
  return <div data-slot="frame-footer" className={cn('flex flex-col gap-1 px-3 py-2 text-[11px] text-muted-foreground', className)} {...props} />;
}
