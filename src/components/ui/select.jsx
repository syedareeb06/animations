import * as React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const SelectCtx = React.createContext({ open: false, setOpen: () => {}, value: '', setValue: () => {}, items: new Map() });

export function Select({ value, defaultValue = '', onValueChange, open: ctrlOpen, onOpenChange, items, children }) {
  const [innerVal, setInnerVal] = React.useState(defaultValue);
  const [innerOpen, setInnerOpen] = React.useState(false);
  const curVal = value !== undefined ? value : innerVal;
  const open = ctrlOpen !== undefined ? ctrlOpen : innerOpen;

  const setOpen = next => {
    if (ctrlOpen === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };
  const setValue = next => {
    if (value === undefined) setInnerVal(next);
    onValueChange?.(next);
    setOpen(false);
  };

  const labelMap = React.useMemo(() => {
    const map = new Map();
    if (Array.isArray(items)) {
      for (const it of items) {
        if (it && typeof it === 'object') map.set(it.value, it.label ?? String(it.value));
      }
    }
    return map;
  }, [items]);

  return (
    <SelectCtx.Provider value={{ open, setOpen, value: curVal, setValue, labelMap }}>
      <div className="relative inline-block w-full text-left">{children}</div>
    </SelectCtx.Provider>
  );
}

export const SelectTrigger = React.forwardRef(function SelectTrigger({ className, size, children, ...props }, ref) {
  const { open, setOpen } = React.useContext(SelectCtx);
  return (
    <button
      ref={ref}
      type="button"
      role="combobox"
      aria-expanded={open}
      onClick={() => setOpen(!open)}
      className={cn(
        'flex h-8 w-full items-center justify-between gap-2 rounded-md border border-slate-700 bg-slate-900 px-2.5 text-xs text-slate-100 cursor-pointer hover:border-slate-500',
        size === 'sm' && 'h-7 text-[11px]',
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <ChevronDown className="size-3.5 shrink-0 text-slate-400" />
    </button>
  );
});

export const SelectButton = SelectTrigger;

export function SelectValue({ placeholder = 'Select...', children, className }) {
  const { value, labelMap } = React.useContext(SelectCtx);
  if (typeof children === 'function') return <span className={cn('truncate', className)}>{children(value)}</span>;
  const display = children ?? labelMap.get(value) ?? (value !== '' && value !== null && value !== undefined ? String(value) : placeholder);
  return <span className={cn('truncate', !value && 'text-slate-400', className)}>{display}</span>;
}

export function SelectContent({ className, children, alignItemWithTrigger, side, ...props }) {
  const { open } = React.useContext(SelectCtx);
  if (!open) return null;
  return (
    <div
      role="listbox"
      className={cn(
        'absolute left-0 top-full z-50 mt-1 max-h-52 w-full min-w-[8rem] overflow-auto rounded-md border border-slate-700 bg-slate-900 p-1 shadow-xl',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export const SelectPopup = SelectContent;

export function SelectItem({ value, className, children, disabled, ...props }) {
  const ctx = React.useContext(SelectCtx);
  const selected = ctx.value === value;
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      disabled={disabled}
      onClick={() => !disabled && ctx.setValue(value)}
      className={cn(
        'flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-xs border-0 bg-transparent text-slate-200 hover:bg-slate-800 cursor-pointer disabled:opacity-50',
        selected && 'bg-slate-800 text-sky-300',
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {selected ? <Check className="size-3.5 shrink-0 text-sky-400" /> : null}
    </button>
  );
}

export const SelectGroup = ({ className, ...props }) => <div className={cn('py-0.5', className)} {...props} />;
export const SelectGroupLabel = ({ className, ...props }) => <div className={cn('px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400', className)} {...props} />;
export const SelectLabel = SelectGroupLabel;
export const SelectSeparator = ({ className, ...props }) => <div className={cn('my-1 h-px bg-slate-800', className)} {...props} />;
