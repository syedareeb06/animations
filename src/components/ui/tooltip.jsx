import * as React from 'react';
import { cn } from '@/lib/utils';

export function TooltipProvider({ children }) {
  return <>{children}</>;
}

const TooltipCtx = React.createContext({ open: false, setOpen: () => {} });

export function Tooltip({ children, open: controlledOpen, onOpenChange }) {
  const [inner, setInner] = React.useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : inner;
  const setOpen = next => {
    if (controlledOpen === undefined) setInner(next);
    onOpenChange?.(next);
  };
  return (
    <TooltipCtx.Provider value={{ open, setOpen }}>
      <span className="relative inline-flex items-center">{children}</span>
    </TooltipCtx.Provider>
  );
}

export function TooltipTrigger({ children, render, asChild, ...props }) {
  const { setOpen } = React.useContext(TooltipCtx);
  const handlers = {
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false),
  };
  if (render && React.isValidElement(render)) {
    return React.cloneElement(render, { ...handlers, ...props }, children);
  }
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { ...handlers, ...props });
  }
  return <span {...handlers} {...props}>{children}</span>;
}

export function TooltipContent({ className, children, side = 'top', ...props }) {
  const { open } = React.useContext(TooltipCtx);
  if (!open) return null;
  return (
    <div
      role="tooltip"
      className={cn(
        'absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] font-medium text-slate-100 shadow-lg pointer-events-none',
        side === 'bottom' ? 'top-full mt-1.5' : 'bottom-full mb-1.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export const TooltipPopup = TooltipContent;
