import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const RadioGroupContext = createContext({ value: undefined, setValue: () => {}, name: undefined });

export function RadioGroup({ value: valueProp, defaultValue, onValueChange, name, className, children, ...props }) {
  const [internal, setInternal] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : internal;
  const setValue = (v) => {
    if (valueProp === undefined) setInternal(v);
    onValueChange?.(v);
  };
  return (
    <RadioGroupContext.Provider value={{ value, setValue, name }}>
      <div role="radiogroup" data-slot="radio-group" className={cn('grid gap-2', className)} {...props}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export function RadioGroupItem({ value, id, disabled, className, ...props }) {
  const ctx = useContext(RadioGroupContext);
  const checked = ctx.value === value;
  return (
    <button
      type="button"
      role="radio"
      id={id}
      disabled={disabled}
      aria-checked={checked}
      data-slot="radio-group-item"
      data-state={checked ? 'checked' : 'unchecked'}
      onClick={() => !disabled && ctx.setValue(value)}
      className={cn(
        'inline-flex aspect-square h-4 w-4 shrink-0 items-center justify-center rounded-full border border-primary text-primary transition-colors',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      {...props}
    >
      {checked ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
    </button>
  );
}

export const Radio = RadioGroupItem;
export const RadioPrimitive = { Root: RadioGroupItem, Indicator: ({ className }) => <span className={className} /> };
export const RadioGroupPrimitive = RadioGroup;
