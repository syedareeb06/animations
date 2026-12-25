import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

export const segmentedControlIndicatorSurfaceClassName = 'bg-background shadow-xs border border-border';
export const segmentedControlItemLayoutClassName = 'inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-all cursor-pointer';
export const segmentedControlItemSizeClassNames = {
  sm: 'h-7 px-2.5 text-[11px]',
  default: 'h-8 px-3 text-xs',
  lg: 'h-9 px-3.5 text-xs',
};

const SegCtx = createContext({ value: undefined, setValue: () => {}, size: 'default' });

export function SegmentedControl({ value: valueProp, defaultValue, onValueChange, size = 'default', className, children, ...props }) {
  const [internal, setInternal] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : internal;
  const setValue = (v) => {
    if (valueProp === undefined) setInternal(v);
    onValueChange?.(v);
  };
  return (
    <SegCtx.Provider value={{ value, setValue, size }}>
      <div
        role="tablist"
        data-slot="segmented-control"
        className={cn('inline-flex items-center gap-1 rounded-lg bg-muted p-1', className)}
        {...props}
      >
        {children}
      </div>
    </SegCtx.Provider>
  );
}

export function SegmentedControlItem({ value, className, children, onClick, ...props }) {
  const ctx = useContext(SegCtx);
  const active = ctx.value === value;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      data-slot="segmented-control-item"
      data-active={active ? '' : undefined}
      onClick={(e) => {
        onClick?.(e);
        ctx.setValue(value);
      }}
      className={cn(
        segmentedControlItemLayoutClassName,
        segmentedControlItemSizeClassNames[ctx.size] || segmentedControlItemSizeClassNames.default,
        active ? segmentedControlIndicatorSurfaceClassName + ' text-foreground' : 'text-muted-foreground hover:text-foreground',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
