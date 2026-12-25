import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Checkbox = React.forwardRef(function Checkbox(
  { className, checked, defaultChecked = false, onCheckedChange, disabled, ...props },
  ref
) {
  const [inner, setInner] = React.useState(defaultChecked);
  const isControlled = checked !== undefined;
  const val = isControlled ? Boolean(checked) : inner;

  return (
    <button
      ref={ref}
      type="button"
      role="checkbox"
      aria-checked={val}
      disabled={disabled}
      onClick={() => {
        if (disabled) return;
        const next = !val;
        if (!isControlled) setInner(next);
        onCheckedChange?.(next);
      }}
      className={cn(
        'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer disabled:opacity-50',
        val ? 'border-sky-400 bg-sky-400 text-slate-950' : 'border-slate-600 bg-slate-900',
        className
      )}
      {...props}
    >
      {val ? <Check className="h-3 w-3 stroke-[3]" /> : null}
    </button>
  );
});
