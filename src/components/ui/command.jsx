import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const CommandContext = createContext({ query: '', setQuery: () => {} });

export function Command({ className, children, ...props }) {
  const [query, setQuery] = useState('');
  return (
    <CommandContext.Provider value={{ query, setQuery }}>
      <div
        data-slot="command"
        className={cn(
          'flex w-full flex-col overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground',
          className
        )}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  );
}

const CommandDialogContext = createContext({ open: false, setOpen: () => {} });

export function CommandDialog({ open: ctrlOpen, onOpenChange, children }) {
  const [innerOpen, setInnerOpen] = useState(false);
  const open = ctrlOpen !== undefined ? ctrlOpen : innerOpen;
  const setOpen = (next) => {
    if (ctrlOpen === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };
  return (
    <CommandDialogContext.Provider value={{ open, setOpen }}>
      {children}
    </CommandDialogContext.Provider>
  );
}

export function CommandInput({ className, onValueChange, value, onChange, ...props }) {
  const { query, setQuery } = useContext(CommandContext);
  const current = value !== undefined ? value : query;
  return (
    <div className="flex items-center border-b border-border px-3 py-1.5" data-slot="command-input-wrapper">
      <input
        type="text"
        value={current}
        onChange={(e) => {
          setQuery(e.target.value);
          onValueChange?.(e.target.value);
          onChange?.(e);
        }}
        className={cn(
          'flex h-8 w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground',
          className
        )}
        {...props}
      />
    </div>
  );
}

export function CommandList({ className, ...props }) {
  return (
    <div
      data-slot="command-list"
      className={cn('max-h-60 overflow-y-auto overflow-x-hidden p-1', className)}
      {...props}
    />
  );
}

export function CommandEmpty({ className, ...props }) {
  return (
    <div
      data-slot="command-empty"
      className={cn('py-4 text-center text-xs text-muted-foreground', className)}
      {...props}
    />
  );
}

export function CommandGroup({ heading, className, children, ...props }) {
  return (
    <div data-slot="command-group" className={cn('overflow-hidden p-1', className)} {...props}>
      {heading ? (
        <div className="px-2 py-1 text-[10px] font-medium text-muted-foreground">{heading}</div>
      ) : null}
      {children}
    </div>
  );
}

export function CommandItem({ className, onSelect, value, onClick, ...props }) {
  return (
    <button
      type="button"
      data-slot="command-item"
      onClick={(e) => {
        onClick?.(e);
        onSelect?.(value ?? '');
      }}
      className={cn(
        'flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-left text-xs hover:bg-accent hover:text-accent-foreground',
        className
      )}
      {...props}
    />
  );
}

export function CommandSeparator({ className, ...props }) {
  return <div data-slot="command-separator" className={cn('-mx-1 my-1 h-px bg-border', className)} {...props} />;
}

export function CommandShortcut({ className, ...props }) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn('ml-auto text-[10px] tracking-widest text-muted-foreground', className)}
      {...props}
    />
  );
}

export function CommandDialogTrigger({ render, children, onClick, className, ...props }) {
  const { setOpen } = useContext(CommandDialogContext);
  const handleClick = (e) => {
    onClick?.(e);
    setOpen(true);
  };
  if (render && typeof render === 'object') {
    const resolvedChildren = children !== undefined ? children : render.props?.children;
    return (
      <span onClick={handleClick} className={cn('inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100', className)} {...props}>
        {resolvedChildren}
      </span>
    );
  }
  return <button type="button" onClick={handleClick} className={cn('inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100', className)} {...props}>{children}</button>;
}

export function CommandDialogPopup({ className, children, ...props }) {
  const { open, setOpen } = useContext(CommandDialogContext);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={() => setOpen(false)}
    >
      <div
        data-slot="command-dialog-popup"
        onClick={(e) => e.stopPropagation()}
        className={cn('w-full max-w-md rounded-xl border border-border bg-popover p-2 shadow-xl', className)}
        {...props}
      >
        {children}
      </div>
    </div>
  );
}

export function CommandPanel({ className, children, ...props }) {
  return <div data-slot="command-panel" className={cn('flex flex-col overflow-hidden rounded-lg', className)} {...props}>{children}</div>;
}

export function CommandFooter({ className, children, ...props }) {
  return <div data-slot="command-footer" className={cn('flex items-center justify-between border-t border-border px-3 py-1.5 text-[10px] text-muted-foreground', className)} {...props}>{children}</div>;
}

export function CommandGroupLabel({ className, children, ...props }) {
  return <div data-slot="command-group-label" className={cn('px-2 py-1 text-[10px] font-medium text-muted-foreground', className)} {...props}>{children}</div>;
}

export function CommandCollection({ children }) {
  if (typeof children === 'function') return null;
  return <>{children}</>;
}

export function CommandCreateHandle() {
  return { open: () => {}, close: () => {}, isOpen: false };
}
