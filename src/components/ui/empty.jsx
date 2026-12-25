import { cn } from '@/lib/utils';

export function Empty({ className, ...props }) {
  return <div data-slot="empty" className={cn('flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border p-4 text-center', className)} {...props} />;
}
export function EmptyHeader({ className, ...props }) { return <div className={cn('flex flex-col items-center gap-1', className)} {...props} />; }
export function EmptyMedia({ className, variant, ...props }) { return <div className={cn('flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground', className)} {...props} />; }
export function EmptyTitle({ className, ...props }) { return <div className={cn('text-xs font-semibold', className)} {...props} />; }
export function EmptyDescription({ className, ...props }) { return <p className={cn('text-[11px] text-muted-foreground m-0', className)} {...props} />; }
export function EmptyContent({ className, ...props }) { return <div className={cn('flex items-center gap-2 pt-1', className)} {...props} />; }
