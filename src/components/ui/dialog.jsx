import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const DlgCtx = React.createContext({ open: false, setOpen: () => {} });

export function Dialog({ open: ctrlOpen, onOpenChange, defaultOpen = false, children }) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = ctrlOpen !== undefined ? ctrlOpen : inner;
  const setOpen = next => {
    if (ctrlOpen === undefined) setInner(next);
    onOpenChange?.(next);
  };
  return <DlgCtx.Provider value={{ open, setOpen }}>{children}</DlgCtx.Provider>;
}

export function DialogTrigger({ render, asChild, children, onClick, ...props }) {
  const { setOpen } = React.useContext(DlgCtx);
  const handle = e => { setOpen(true); onClick?.(e); };
  if (render && React.isValidElement(render)) return React.cloneElement(render, { onClick: handle, ...props }, children);
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, { onClick: handle, ...props });
  return <button type="button" onClick={handle} className="inline-flex items-center rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" {...props}>{children}</button>;
}

export function DialogContent({ className, children, showCloseButton = true, ...props }) {
  const { open, setOpen } = React.useContext(DlgCtx);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        onClick={e => e.stopPropagation()}
        className={cn('relative w-full max-w-md rounded-xl border border-slate-700 bg-slate-950 p-5 text-slate-100 shadow-2xl', className)}
        {...props}
      >
        {showCloseButton ? (
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute right-3 top-3 border-0 bg-transparent text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="size-4" />
          </button>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export const DialogPopup = DialogContent;
export const DialogHeader = ({ className, ...props }) => <div className={cn('mb-3 flex flex-col gap-1', className)} {...props} />;
export const DialogFooter = ({ className, ...props }) => <div className={cn('mt-4 flex justify-end gap-2', className)} {...props} />;
export const DialogTitle = ({ className, ...props }) => <h3 className={cn('m-0 text-sm font-semibold text-slate-100', className)} {...props} />;
export const DialogDescription = ({ className, ...props }) => <p className={cn('m-0 text-xs text-slate-400', className)} {...props} />;
export const DialogPanel = ({ className, ...props }) => <div className={cn('py-1', className)} {...props} />;
export function DialogClose({ render, children, ...props }) {
  const { setOpen } = React.useContext(DlgCtx);
  if (render && React.isValidElement(render)) return React.cloneElement(render, { onClick: () => setOpen(false), ...props }, children);
  return <button type="button" onClick={() => setOpen(false)} className="border-0 bg-transparent text-xs text-slate-300 cursor-pointer" {...props}>{children}</button>;
}
export function DialogPortal({ children }) { return <>{children}</>; }
export function DialogOverlay() { return null; }
