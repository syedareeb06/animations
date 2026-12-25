import { cn } from '@/lib/utils';

export function Fieldset({ className, ...props }) {
  return <fieldset data-slot="fieldset" className={cn('flex w-full max-w-sm flex-col gap-3 border-0 p-0 m-0', className)} {...props} />;
}
export function FieldsetLegend({ className, ...props }) {
  return <legend data-slot="fieldset-legend" className={cn('text-sm font-semibold text-foreground mb-1', className)} {...props} />;
}
