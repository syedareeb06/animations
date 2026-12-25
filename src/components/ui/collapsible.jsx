import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const CollCtx = createContext({ open: false, setOpen: () => {} });

export function Collapsible({ open: openProp, defaultOpen = false, onOpenChange, className, children, ...props }) {
  const [internal, setInternal] = useState(defaultOpen);
  const open = openProp !== undefined ? openProp : internal;
  const setOpen = (v) => {
    if (openProp === undefined) setInternal(v);
    onOpenChange?.(v);
  };
  return (
    <CollCtx.Provider value={{ open, setOpen }}>
      <div data-slot="collapsible" data-state={open ? 'open' : 'closed'} className={cn('w-full', className)} {...props}>
        {children}
      </div>
    </CollCtx.Provider>
  );
}
export function CollapsibleTrigger({ render, children, onClick, className, ...props }) {
  const { open, setOpen } = useContext(CollCtx);
  if (render) return <span onClick={(e) => { onClick?.(e); setOpen(!open); }} className="inline-flex cursor-pointer">{render}</span>;
  return <button type="button" onClick={(e) => { onClick?.(e); setOpen(!open); }} className={cn('cursor-pointer', className)} {...props}>{children}</button>;
}
export function CollapsiblePanel({ className, children, ...props }) {
  const { open } = useContext(CollCtx);
  if (!open) return null;
  return <div data-slot="collapsible-panel" className={cn('pt-1', className)} {...props}>{children}</div>;
}
export const CollapsibleContent = CollapsiblePanel;
