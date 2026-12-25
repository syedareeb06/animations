import * as React from 'react';
import { cn } from '@/lib/utils';

export function TooltipProvider({ children }) {
  return <>{children}</>;
}

export function TooltipCreateHandle() {
  return { _payload: undefined, _listeners: new Set() };
}

const TooltipCtx = React.createContext({ open: false, setOpen: () => {}, payload: undefined });

export function Tooltip({ children, open: controlledOpen, onOpenChange, handle }) {
  const [inner, setInner] = React.useState(false);
  const [payload, setPayload] = React.useState(undefined);
  const open = controlledOpen !== undefined ? controlledOpen : inner;

  React.useEffect(() => {
    if (!handle) return;
    const listener = (nextOpen, nextPayload) => {
      setInner(nextOpen);
      setPayload(nextPayload);
    };
    handle._listeners.add(listener);
    return () => handle._listeners.delete(listener);
  }, [handle]);

  const setOpen = next => {
    if (controlledOpen === undefined) setInner(next);
    onOpenChange?.(next);
  };

  const rendered = typeof children === 'function' ? (open ? children({ payload }) : null) : children;

  return (
    <TooltipCtx.Provider value={{ open, setOpen, payload }}>
      <span className="relative inline-flex items-center">{rendered}</span>
    </TooltipCtx.Provider>
  );
}

export function TooltipTrigger({ children, render, asChild, handle, payload, ...props }) {
  const { setOpen } = React.useContext(TooltipCtx);
  const show = () => {
    if (handle) handle._listeners.forEach(fn => fn(true, payload));
    else setOpen(true);
  };
  const hide = () => {
    if (handle) handle._listeners.forEach(fn => fn(false, undefined));
    else setOpen(false);
  };
  const handlers = {
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: show,
    onBlur: hide,
  };
  if (render && React.isValidElement(render)) {
    const resolvedChildren = children !== undefined ? children : render.props?.children;
    return React.cloneElement(render, { ...handlers, ...props }, resolvedChildren);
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
        side === 'bottom' ? 'top-full mt-1.5' : side === 'right' ? 'left-full ml-1.5 top-1/2 -translate-y-1/2 translate-x-0' : 'bottom-full mb-1.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export const TooltipPopup = TooltipContent;
