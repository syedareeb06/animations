import { cn } from '@/lib/utils';

export function Pagination({ className, ...props }) {
  return <nav role="navigation" aria-label="pagination" data-slot="pagination" className={cn('mx-auto flex w-full justify-center', className)} {...props} />;
}
export function PaginationContent({ className, ...props }) {
  return <ul data-slot="pagination-content" className={cn('flex items-center gap-1 list-none m-0 p-0', className)} {...props} />;
}
export function PaginationItem({ ...props }) {
  return <li data-slot="pagination-item" {...props} />;
}
export function PaginationLink({ className, isActive, render, children, ...props }) {
  if (render) return render;
  return (
    <a
      aria-current={isActive ? 'page' : undefined}
      data-slot="pagination-link"
      className={cn(
        'inline-flex h-7 min-w-7 items-center justify-center rounded-md px-2 text-xs font-medium transition-colors cursor-pointer',
        isActive ? 'border border-border bg-background text-foreground shadow-xs' : 'text-muted-foreground hover:bg-accent hover:text-foreground',
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
export function PaginationPrevious({ className, children, ...props }) {
  return <PaginationLink aria-label="Previous page" className={cn('gap-1 px-2', className)} {...props}>{children || '‹ Prev'}</PaginationLink>;
}
export function PaginationNext({ className, children, ...props }) {
  return <PaginationLink aria-label="Next page" className={cn('gap-1 px-2', className)} {...props}>{children || 'Next ›'}</PaginationLink>;
}
export function PaginationEllipsis({ className, ...props }) {
  return <span aria-hidden="true" className={cn('px-1.5 text-xs text-muted-foreground', className)} {...props}>…</span>;
}
