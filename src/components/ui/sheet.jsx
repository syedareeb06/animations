import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const SheetCtx = React.createContext({ open: false, setOpen: () => {} });

export function Sheet({ open: ctrlOpen, onOpenChange, defaultOpen = false, children }) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = ctrlOpen !== undefined ? ctrlOpen : inner;
  const setOpen = next => {
    if (ctrlOpen === undefined) setInner(next);
    onOpenChange?.(next);
  };
  return <SheetCtx.Provider value={{ open, setOpen }}>{children}</SheetCtx.Provider>;
}

export function SheetTrigger({ render, asChild, children, onClick, ...props }) {
  const { setOpen } = React.useContext(SheetCtx);
  const handle = e => { setOpen(true); onClick?.(e); };
  if (render && React.isValidElement(render)) return React.cloneElement(render, { onClick: handle, ...props }, children);
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, { onClick: handle, ...props });
  return <button type="button" onClick={handle} className="inline-flex items-center rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" {...props}>{children}</button>;
}

export function SheetContent({ className, side = 'right', children, ...props }) {
  const { open, setOpen } = React.useContext(SheetCtx);
  if (!open) return null;
  return (
    <div className={cn('fixed inset-0 z-50 flex bg-black/70', side === 'left' ? 'justify-start' : 'justify-end')} onClick={() => setOpen(false)}>
      <div
        role="dialog"
        onClick={e => e.stopPropagation()}
        className={cn('relative h-full w-72 max-w-full border-slate-700 bg-slate-950 p-5 text-slate-100 shadow-2xl', side === 'left' ? 'border-r' : 'border-l', className)}
        {...props}
      >
        <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute right-3 top-3 border-0 bg-transparent text-slate-400 cursor-pointer">
          <X className="size-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

export const SheetHeader = ({ className, ...props }) => <div className={cn('mb-3 flex flex-col gap-1', className)} {...props} />;
export const SheetFooter = ({ className, ...props }) => <div className={cn('mt-4 flex justify-end gap-2', className)} {...props} />;
export const SheetTitle = ({ className, ...props }) => <h3 className={cn('m-0 text-sm font-semibold text-slate-100', className)} {...props} />;
export const SheetDescription = ({ className, ...props }) => <p className={cn('m-0 text-xs text-slate-400', className)} {...props} />;
export const SheetPanel = ({ className, ...props }) => <div className={cn('py-1', className)} {...props} />;
export function SheetClose({ render, children, ...props }) {
  const { setOpen } = React.useContext(SheetCtx);
  if (render && React.isValidElement(render)) return React.cloneElement(render, { onClick: () => setOpen(false), ...props }, children);
  return <button type="button" onClick={() => setOpen(false)} className="border-0 bg-transparent text-xs text-slate-300 cursor-pointer" {...props}>{children}</button>;
}
export function SheetPortal({ children }) { return <>{children}</>; }
export function SheetOverlay() { return null; }
export const SheetPopup = SheetContent;
export function DialogLayerProvider({ children }) { return <>{children}</>; }
export function useDialogLayer() { return { depth: 0, register: () => () => {}, hasChildLayer: false }; }
