import * as React from 'react';
import { cn } from '@/lib/utils';

const CmdkCtx = React.createContext({ search: '', setSearch: () => {} });

export const Command = React.forwardRef(function Command({ className, children, onKeyDown, ...props }, ref) {
  const [search, setSearch] = React.useState('');
  return (
    <CmdkCtx.Provider value={{ search, setSearch }}>
      <div ref={ref} className={cn('flex flex-col overflow-hidden rounded-md', className)} onKeyDown={onKeyDown} {...props}>
        {children}
      </div>
    </CmdkCtx.Provider>
  );
});

Command.Input = React.forwardRef(function CommandInput({ className, value, onValueChange, onChange, ...props }, ref) {
  const ctx = React.useContext(CmdkCtx);
  const handle = (e) => {
    ctx.setSearch(e.target.value);
    onValueChange?.(e.target.value);
    onChange?.(e);
  };
  return (
    <input
      ref={ref}
      value={value !== undefined ? value : undefined}
      onChange={handle}
      className={cn('w-full bg-transparent text-xs outline-none placeholder:text-slate-400', className)}
      {...props}
    />
  );
});

Command.List = React.forwardRef(function CommandList({ className, ...props }, ref) {
  return <div ref={ref} className={cn('max-h-48 overflow-y-auto', className)} {...props} />;
});

Command.Empty = React.forwardRef(function CommandEmpty({ className, ...props }, ref) {
  return <div ref={ref} className={cn('py-3 text-center text-xs text-slate-400', className)} {...props} />;
});

Command.Group = React.forwardRef(function CommandGroup({ heading, className, children, ...props }, ref) {
  return (
    <div ref={ref} className={cn('p-1', className)} {...props}>
      {heading ? <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">{heading}</div> : null}
      {children}
    </div>
  );
});

Command.Item = React.forwardRef(function CommandItem({ className, onSelect, onClick, value, disabled, children, ...props }, ref) {
  return (
    <div
      ref={ref}
      role="option"
      aria-disabled={disabled}
      onClick={(e) => {
        if (disabled) return;
        onSelect?.(value ?? '');
        onClick?.(e);
      }}
      className={cn('flex cursor-pointer items-center rounded px-2 py-1.5 text-xs hover:bg-slate-800', disabled && 'opacity-50 pointer-events-none', className)}
      {...props}
    >
      {children}
    </div>
  );
});

Command.Separator = function CommandSeparator({ className, ...props }) {
  return <div className={cn('my-1 h-px bg-slate-800', className)} {...props} />;
};

export function useCommandState(selector) {
  const { search } = React.useContext(CmdkCtx);
  const state = { search, value: '', filtered: { count: 0, items: new Map(), groups: new Set() } };
  return typeof selector === 'function' ? selector(state) : state;
}

export default Command;
