import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const NumberFieldCtx = createContext({ value: 0, setValue: () => {}, min: -Infinity, max: Infinity, step: 1 });

export function NumberField({ value: valueProp, defaultValue = 0, onValueChange, min = -Infinity, max = Infinity, step = 1, className, children, ...props }) {
  const [internal, setInternal] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : internal;
  const setValue = (v) => {
    const clamped = Math.min(max, Math.max(min, Number.isFinite(v) ? v : 0));
    if (valueProp === undefined) setInternal(clamped);
    onValueChange?.(clamped);
  };
  return (
    <NumberFieldCtx.Provider value={{ value, setValue, min, max, step }}>
      <div data-slot="number-field" className={cn('flex flex-col gap-1.5', className)} {...props}>
        {children}
      </div>
    </NumberFieldCtx.Provider>
  );
}

export function NumberFieldGroup({ className, ...props }) {
  return (
    <div
      data-slot="number-field-group"
      className={cn('inline-flex items-center rounded-md border border-input bg-background shadow-xs', className)}
      {...props}
    />
  );
}

export function NumberFieldDecrement({ className, children, ...props }) {
  const { value, setValue, step } = useContext(NumberFieldCtx);
  return (
    <button
      type="button"
      onClick={() => setValue(value - step)}
      className={cn('inline-flex h-8 w-8 items-center justify-center text-sm hover:bg-accent rounded-l-md cursor-pointer', className)}
      {...props}
    >
      {children || '−'}
    </button>
  );
}

export function NumberFieldIncrement({ className, children, ...props }) {
  const { value, setValue, step } = useContext(NumberFieldCtx);
  return (
    <button
      type="button"
      onClick={() => setValue(value + step)}
      className={cn('inline-flex h-8 w-8 items-center justify-center text-sm hover:bg-accent rounded-r-md cursor-pointer', className)}
      {...props}
    >
      {children || '+'}
    </button>
  );
}

export function NumberFieldInput({ className, onChange, ...props }) {
  const { value, setValue } = useContext(NumberFieldCtx);
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => {
        setValue(Number(e.target.value));
        onChange?.(e);
      }}
      className={cn('h-8 w-16 bg-transparent text-center text-xs tabular-nums outline-none', className)}
      {...props}
    />
  );
}

export function NumberFieldScrubArea({ className, children, ...props }) {
  return (
    <div data-slot="number-field-scrub-area" className={cn('flex cursor-ew-resize items-center gap-1 select-none', className)} {...props}>
      {children}
    </div>
  );
}
