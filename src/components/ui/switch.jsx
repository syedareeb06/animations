import * as React from 'react';
import { cn } from '@/lib/utils';

export const Switch = React.forwardRef(function Switch(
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
      role="switch"
      aria-checked={val}
      disabled={disabled}
      onClick={() => {
        if (disabled) return;
        const next = !val;
        if (!isControlled) setInner(next);
        onCheckedChange?.(next);
      }}
      className={cn(
        'relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-0 transition-colors disabled:opacity-50',
        val ? 'bg-sky-400' : 'bg-slate-700',
        className
      )}
      {...props}
    >
      <span
        className={cn(
          'pointer-events-none block h-4 w-4 rounded-full bg-white shadow transition-transform',
          val ? 'translate-x-4' : 'translate-x-0.5'
        )}
      />
    </button>
  );
});
