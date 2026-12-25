import { cn } from '@/lib/utils';

export function Breadcrumb({ ...props }) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}
export function BreadcrumbList({ className, ...props }) {
  return <ol data-slot="breadcrumb-list" className={cn('flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground list-none m-0 p-0', className)} {...props} />;
}
export function BreadcrumbItem({ className, ...props }) {
  return <li data-slot="breadcrumb-item" className={cn('inline-flex items-center gap-1.5', className)} {...props} />;
}
export function BreadcrumbLink({ className, render, children, ...props }) {
  if (render) return render;
  return <a data-slot="breadcrumb-link" className={cn('hover:text-foreground transition-colors cursor-pointer', className)} {...props}>{children}</a>;
}
export function BreadcrumbPage({ className, ...props }) {
  return <span role="link" aria-current="page" data-slot="breadcrumb-page" className={cn('font-medium text-foreground', className)} {...props} />;
}
export function BreadcrumbSeparator({ children, className, ...props }) {
  return <li role="presentation" aria-hidden="true" data-slot="breadcrumb-separator" className={cn('opacity-60', className)} {...props}>{children || '/'}</li>;
}
export function BreadcrumbEllipsis({ className, ...props }) {
  return <span role="presentation" data-slot="breadcrumb-ellipsis" className={cn('px-1 text-muted-foreground', className)} {...props}>…</span>;
}
