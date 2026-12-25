import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const AutoCtx = createContext({
  query: '',
  setQuery: () => {},
  open: false,
  setOpen: () => {},
  items: [],
  onSelect: () => {},
});

export function useAutocompleteFilter() {
  return {
    contains: (item, query) => {
      if (!query) return true;
      const text = typeof item === 'string' ? item : (item?.label || item?.value || JSON.stringify(item));
      return String(text).toLowerCase().includes(String(query).toLowerCase());
    },
  };
}

export function Autocomplete({ items = [], value, defaultValue = '', onValueChange, children, className, ...props }) {
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const query = value !== undefined ? value : internal;
  const setQuery = (q) => {
    if (value === undefined) setInternal(q);
    onValueChange?.(q);
  };
  return (
    <AutoCtx.Provider value={{ query, setQuery, open, setOpen, items, onSelect: (v) => { setQuery(v); setOpen(false); } }}>
      <div data-slot="autocomplete" className={cn('relative w-full', className)} {...props}>
        {children}
      </div>
    </AutoCtx.Provider>
  );
}

export function AutocompleteInput({ className, placeholder = 'Search...', onFocus, onBlur, onChange, ...props }) {
  const { query, setQuery, setOpen } = useContext(AutoCtx);
  return (
    <input
      type="text"
      value={query}
      placeholder={placeholder}
      onFocus={(e) => { setOpen(true); onFocus?.(e); }}
      onBlur={(e) => { setTimeout(() => setOpen(false), 120); onBlur?.(e); }}
      onChange={(e) => { setQuery(e.target.value); setOpen(true); onChange?.(e); }}
      className={cn(
        'flex h-8 w-full rounded-md border border-input bg-background px-2.5 text-xs outline-none placeholder:text-muted-foreground',
        className
      )}
      {...props}
    />
  );
}

export function AutocompletePopup({ className, children, ...props }) {
  const { open } = useContext(AutoCtx);
  if (!open) return null;
  return (
    <div
      data-slot="autocomplete-popup"
      className={cn('absolute z-50 mt-1 w-full rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md', className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function AutocompleteList({ className, children, ...props }) {
  const { items, query } = useContext(AutoCtx);
  if (typeof children === 'function') {
    const filtered = items.filter((item) => {
      if (!query) return true;
      const text = typeof item === 'string' ? item : (item?.label || item?.value || '');
      return String(text).toLowerCase().includes(String(query).toLowerCase());
    });
    return <div className={cn('max-h-48 overflow-y-auto', className)} {...props}>{filtered.map(children)}</div>;
  }
  return <div className={cn('max-h-48 overflow-y-auto', className)} {...props}>{children}</div>;
}

export function AutocompleteCollection({ children }) {
  const { items } = useContext(AutoCtx);
  if (typeof children === 'function') return <>{items.map(children)}</>;
  return <>{children}</>;
}

export function AutocompleteEmpty({ className, children, ...props }) {
  return <div className={cn('py-2 text-center text-xs text-muted-foreground', className)} {...props}>{children}</div>;
}

export function AutocompleteGroup({ className, children, ...props }) {
  return <div className={cn('py-1', className)} {...props}>{children}</div>;
}

export function AutocompleteGroupLabel({ className, children, ...props }) {
  return <div className={cn('px-2 py-1 text-[10px] font-medium text-muted-foreground', className)} {...props}>{children}</div>;
}

export function AutocompleteItem({ value, className, children, onClick, ...props }) {
  const { onSelect } = useContext(AutoCtx);
  return (
    <button
      type="button"
      onClick={(e) => {
        onClick?.(e);
        onSelect(typeof value === 'string' ? value : (value?.value || value?.label || ''));
      }}
      className={cn('flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-left text-xs hover:bg-accent hover:text-accent-foreground', className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function AutocompleteSeparator({ className, ...props }) {
  return <div className={cn('my-1 h-px bg-border', className)} {...props} />;
}

export function AutocompleteStatus({ className, children, ...props }) {
  return <div className={cn('px-2 py-1 text-[10px] text-muted-foreground', className)} {...props}>{children}</div>;
}
