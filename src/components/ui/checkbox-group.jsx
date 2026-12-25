import { cn } from '@/lib/utils';

export function CheckboxGroup({ className, children, value, defaultValue, onValueChange, allValues, ...props }) {
  return (
    <div role="group" data-slot="checkbox-group" className={cn('flex flex-col items-start gap-2', className)} {...props}>
      {children}
    </div>
  );
}
