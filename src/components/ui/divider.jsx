import { cn } from '@/lib/utils';

export function Divider({ children, className, orientation = 'horizontal', ...props }) {
  if (orientation === 'vertical') {
    return <div role="separator" aria-orientation="vertical" className={cn('h-full w-px bg-border', className)} {...props} />;
  }
  if (children) {
    return (
      <div role="separator" className={cn('flex w-full items-center gap-3 text-xs text-muted-foreground', className)} {...props}>
        <span className="h-px flex-1 bg-border" />
        <span className="shrink-0">{children}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
    );
  }
  return <div role="separator" className={cn('h-px w-full bg-border', className)} {...props} />;
}

export default Divider;
