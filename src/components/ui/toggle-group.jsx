import * as React from 'react';
import { cn } from '@/lib/utils';

const TgCtx = React.createContext({ value: [], toggle: () => {} });

export const toggleVariants = ({ variant, size, className } = {}) =>
  cn(
    'inline-flex items-center justify-center rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors border border-slate-700 cursor-pointer',
    variant === 'outline' ? 'bg-transparent text-slate-200 hover:bg-slate-800' : 'bg-slate-900 text-slate-200 hover:bg-slate-800',
    size === 'sm' && 'px-2 py-1 text-[11px]',
    className
  );

export function Toggle({ pressed, defaultPressed = false, onPressedChange, className, variant, size, disabled, children, ...props }) {
  const [inner, setInner] = React.useState(defaultPressed);
  const active = pressed !== undefined ? pressed : inner;
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={() => {
        const next = !active;
        if (pressed === undefined) setInner(next);
        onPressedChange?.(next);
      }}
      className={cn(
        'inline-flex items-center justify-center rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors border border-slate-700 cursor-pointer',
        active ? 'bg-sky-400 text-slate-950 border-sky-400' : 'bg-slate-900 text-slate-200 hover:bg-slate-800',
        size === 'sm' && 'px-2 py-1 text-[11px]',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ToggleGroup({ multiple = false, value, defaultValue = [], onValueChange, variant, size, orientation = 'horizontal', className, children, ...props }) {
  const norm = v => (Array.isArray(v) ? v : v ? [v] : []);
  const [inner, setInner] = React.useState(norm(defaultValue));
  const cur = value !== undefined ? norm(value) : inner;

  const toggle = id => {
    const next = multiple
      ? (cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id])
      : (cur.includes(id) ? [] : [id]);
    if (value === undefined) setInner(next);
    onValueChange?.(multiple ? next : (next[0] ?? ''));
  };

  return (
    <TgCtx.Provider value={{ value: cur, toggle, size }}>
      <div
        role="group"
        className={cn('inline-flex gap-1 rounded-lg border border-slate-700/80 bg-slate-900 p-1', orientation === 'vertical' && 'flex-col', className)}
        {...props}
      >
        {children}
      </div>
    </TgCtx.Provider>
  );
}

export function ToggleGroupItem({ value, className, children, disabled, ...props }) {
  const ctx = React.useContext(TgCtx);
  const active = ctx.value.includes(value);
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={() => !disabled && ctx.toggle(value)}
      className={cn(
        'inline-flex items-center justify-center rounded-md px-2.5 py-1 text-xs font-medium border-0 transition-colors cursor-pointer',
        active ? 'bg-sky-400 text-slate-950' : 'bg-transparent text-slate-300 hover:bg-slate-800',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export const ToggleGroupSeparator = ({ className, ...props }) => <span className={cn('w-px self-stretch bg-slate-700', className)} {...props} />;
