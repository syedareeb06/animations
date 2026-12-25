import * as React from 'react';
import { cn } from '@/lib/utils';

const PopCtx = React.createContext({ open: false, setOpen: () => {} });

export function Popover({ open: ctrlOpen, onOpenChange, defaultOpen = false, children }) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = ctrlOpen !== undefined ? ctrlOpen : inner;
  const setOpen = next => {
    if (ctrlOpen === undefined) setInner(next);
    onOpenChange?.(next);
  };
  return (
    <PopCtx.Provider value={{ open, setOpen }}>
      <div className="relative inline-block">{children}</div>
    </PopCtx.Provider>
  );
}

export function PopoverTrigger({ render, asChild, children, onClick, ...props }) {
  const { open, setOpen } = React.useContext(PopCtx);
  const handle = e => { setOpen(!open); onClick?.(e); };
  if (render && React.isValidElement(render)) return React.cloneElement(render, { onClick: handle, ...props }, children);
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, { onClick: handle, ...props });
  return <button type="button" onClick={handle} className="inline-flex items-center rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" {...props}>{children}</button>;
}

export function PopoverContent({ className, side = 'bottom', align = 'center', children, ...props }) {
  const { open } = React.useContext(PopCtx);
  if (!open) return null;
  return (
    <div
      className={cn(
        'absolute z-50 w-56 rounded-lg border border-slate-700 bg-slate-900 p-3 text-xs text-slate-100 shadow-2xl',
        side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
        align === 'start' ? 'left-0' : align === 'end' ? 'right-0' : 'left-1/2 -translate-x-1/2',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export const PopoverPopup = PopoverContent;
export const PopoverHeader = ({ className, ...props }) => <div className={cn('mb-2 flex flex-col gap-0.5', className)} {...props} />;
export const PopoverFooter = ({ className, ...props }) => <div className={cn('mt-2 flex items-center justify-end gap-2', className)} {...props} />;
export const PopoverTitle = ({ className, ...props }) => <h4 className={cn('m-0 mb-1 text-xs font-semibold text-slate-100', className)} {...props} />;
export const PopoverDescription = ({ className, ...props }) => <p className={cn('m-0 text-[11px] text-slate-400', className)} {...props} />;
export function PopoverClose({ render, children, ...props }) {
  const { setOpen } = React.useContext(PopCtx);
  if (render && React.isValidElement(render)) return React.cloneElement(render, { onClick: () => setOpen(false), ...props }, children);
  return <button type="button" onClick={() => setOpen(false)} className="border-0 bg-transparent text-xs text-slate-300 cursor-pointer" {...props}>{children}</button>;
}
export function PopoverCreateHandle() { return { _listeners: new Set() }; }
