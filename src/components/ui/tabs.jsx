import * as React from 'react';
import { cn } from '@/lib/utils';

const TabsCtx = React.createContext({ value: '', setValue: () => {} });

export function Tabs({ value, defaultValue = '', onValueChange, className, children, ...props }) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const setValue = next => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  return (
    <TabsCtx.Provider value={{ value: current, setValue }}>
      <div className={cn('flex flex-col gap-2', className)} {...props}>{children}</div>
    </TabsCtx.Provider>
  );
}

export function TabsList({ className, ...props }) {
  return (
    <div
      role="tablist"
      className={cn('inline-flex items-center gap-1 rounded-lg bg-slate-900 p-1 text-slate-400', className)}
      {...props}
    />
  );
}

export function TabsTrigger({ value, className, onClick, ...props }) {
  const ctx = React.useContext(TabsCtx);
  const active = ctx.value === value;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      data-state={active ? 'active' : 'inactive'}
      onClick={e => {
        ctx.setValue(value);
        onClick?.(e);
      }}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors border-0 cursor-pointer',
        active ? 'bg-slate-800 text-slate-100 shadow-sm' : 'bg-transparent text-slate-400 hover:text-slate-200',
        className
      )}
      {...props}
    />
  );
}

export const TabsTab = TabsTrigger;

export function TabsContent({ value, className, ...props }) {
  const ctx = React.useContext(TabsCtx);
  if (ctx.value !== value) return null;
  return <div role="tabpanel" className={cn('mt-1', className)} {...props} />;
}

export const TabsPanel = TabsContent;
