import * as React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const ComboCtx = React.createContext({
  open: false, setOpen: () => {},
  query: '', setQuery: () => {},
  value: '', setValue: () => {},
  items: []
});

export function Combobox({ items = [], multiple = false, value, defaultValue, onValueChange, open: ctrlOpen, onOpenChange, children }) {
  const initialDefault = defaultValue !== undefined ? defaultValue : (multiple ? [] : '');
  const [innerVal, setInnerVal] = React.useState(initialDefault);
  const [innerOpen, setInnerOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const rawVal = value !== undefined ? value : innerVal;
  const curVal = multiple ? (Array.isArray(rawVal) ? rawVal : (rawVal ? [rawVal] : [])) : rawVal;
  const open = ctrlOpen !== undefined ? ctrlOpen : innerOpen;

  const setOpen = next => {
    if (ctrlOpen === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };
  const setValue = next => {
    if (multiple) {
      const exists = curVal.some(v => (v?.value ?? v) === (next?.value ?? next));
      const updated = exists
        ? curVal.filter(v => (v?.value ?? v) !== (next?.value ?? next))
        : [...curVal, next];
      if (value === undefined) setInnerVal(updated);
      onValueChange?.(updated);
      return;
    }
    if (value === undefined) setInnerVal(next);
    onValueChange?.(next);
    setOpen(false);
  };

  return (
    <ComboCtx.Provider value={{ open, setOpen, query, setQuery, value: curVal, setValue, items, multiple }}>
      <div className="relative inline-block w-full text-left">{children}</div>
    </ComboCtx.Provider>
  );
}

export function ComboboxInput({ className, placeholder = 'Search...', showTrigger = true, showClear, ...props }) {
  const { open, setOpen, query, setQuery, value } = React.useContext(ComboCtx);
  const valStr = Array.isArray(value) ? value.join(', ') : (value && typeof value === 'object' ? (value.label ?? '') : String(value ?? ''));
  return (
    <div className={cn('flex h-8 w-full items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2 text-xs text-slate-100', className)}>
      <input
        value={query || valStr}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onChange={e => { setQuery(e.target.value); setOpen(true); }}
        className="min-w-0 flex-1 bg-transparent text-xs text-slate-100 placeholder:text-slate-500 outline-none border-0"
        {...props}
      />
      {showTrigger ? (
        <button type="button" onClick={() => setOpen(!open)} className="border-0 bg-transparent p-0 text-slate-400 cursor-pointer">
          <ChevronDown className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}

export function ComboboxTrigger({ className, render, children, ...props }) {
  const { open, setOpen } = React.useContext(ComboCtx);
  const onClick = () => setOpen(!open);
  if (render && React.isValidElement(render)) return React.cloneElement(render, { onClick, ...props }, children);
  return <button type="button" onClick={onClick} className={cn('inline-flex items-center justify-between gap-2 rounded-md border border-slate-700 bg-slate-900 px-2.5 h-8 text-xs text-slate-100 cursor-pointer', className)} {...props}>{children}</button>;
}

export function ComboboxValue({ placeholder = 'Select...', children }) {
  const { value } = React.useContext(ComboCtx);
  if (typeof children === 'function') return <>{children(value)}</>;
  const txt = value && typeof value === 'object' ? (value.label ?? '') : String(value ?? '');
  return <span className={cn('truncate', !txt && 'text-slate-400')}>{txt || placeholder}</span>;
}

export function ComboboxPopup({ className, children, ...props }) {
  const { open } = React.useContext(ComboCtx);
  if (!open) return null;
  return (
    <div className={cn('absolute left-0 top-full z-50 mt-1 max-h-52 w-full overflow-auto rounded-md border border-slate-700 bg-slate-900 p-1 shadow-xl', className)} {...props}>
      {children}
    </div>
  );
}

export const ComboboxContent = ComboboxPopup;

export function ComboboxList({ children, className, ...props }) {
  const { items, query } = React.useContext(ComboCtx);
  const filtered = query
    ? items.filter(it => JSON.stringify(it).toLowerCase().includes(query.toLowerCase()))
    : items;
  return (
    <div className={cn('flex flex-col gap-0.5', className)} {...props}>
      {typeof children === 'function' ? filtered.map(it => children(it)) : children}
    </div>
  );
}

export function ComboboxItem({ value, className, children, ...props }) {
  const ctx = React.useContext(ComboCtx);
  const selected = ctx.value === value;
  return (
    <button
      type="button"
      onClick={() => ctx.setValue(value)}
      className={cn(
        'flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-xs border-0 bg-transparent text-slate-200 hover:bg-slate-800 cursor-pointer',
        selected && 'bg-slate-800 text-sky-300',
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {selected ? <Check className="size-3.5 text-sky-400" /> : null}
    </button>
  );
}

export const ComboboxEmpty = ({ className, children, ...props }) => <div className={cn('py-2 text-center text-xs text-slate-400', className)} {...props}>{children}</div>;
export const ComboboxGroup = ({ className, ...props }) => <div className={cn('py-0.5', className)} {...props} />;
export const ComboboxGroupLabel = ({ className, ...props }) => <div className={cn('px-2 py-1 text-[10px] font-semibold uppercase text-slate-400', className)} {...props} />;
export const ComboboxSeparator = ({ className, ...props }) => <div className={cn('my-1 h-px bg-slate-800', className)} {...props} />;
export const ComboboxChips = ({ className, ...props }) => <div className={cn('flex flex-wrap gap-1 rounded-md border border-slate-700 bg-slate-900 p-1.5', className)} {...props} />;
export const ComboboxChip = ({ className, children, ...props }) => <span className={cn('inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-100', className)} {...props}>{children}</span>;
export const ComboboxChipRemove = ({ className, ...props }) => <button type="button" className={cn('border-0 bg-transparent text-slate-400 cursor-pointer', className)} {...props}>×</button>;
export const ComboboxChipsInput = ComboboxInput;
export const ComboboxCollection = ({ children }) => <>{children}</>;
export const ComboboxRow = ({ className, ...props }) => <div className={cn('flex items-center gap-1', className)} {...props} />;
export const ComboboxClear = () => null;
export const ComboboxStatus = () => null;
export function useComboboxAnchor() { return React.useRef(null); }
