import * as React from 'react';
import { cn } from '@/lib/utils';

const HoverCtx = React.createContext({ open: false, setOpen: () => {} });

export function HoverCard({ children, open: ctrlOpen, onOpenChange, defaultOpen = false }) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = ctrlOpen !== undefined ? ctrlOpen : inner;
  const setOpen = (next) => {
    if (ctrlOpen === undefined) setInner(next);
    onOpenChange?.(next);
  };
  return (
    <HoverCtx.Provider value={{ open, setOpen }}>
      <div className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
        {children}
      </div>
    </HoverCtx.Provider>
  );
}

export function HoverCardTrigger({ asChild, children, ...props }) {
  if (asChild && React.isValidElement(children)) return children;
  return <span className="cursor-pointer" {...props}>{children}</span>;
}

export function HoverCardContent({ className, side = 'top', align = 'center', children, ...props }) {
  const { open } = React.useContext(HoverCtx);
  if (!open) return null;
  return (
    <div
      className={cn(
        'absolute z-50 w-56 rounded-lg border border-slate-700 bg-slate-900 p-3 text-xs text-slate-100 shadow-xl',
        side === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2',
        align === 'start' ? 'left-0' : align === 'end' ? 'right-0' : 'left-1/2 -translate-x-1/2',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
