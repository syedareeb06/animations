import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const AlertDialogCtx = createContext({ open: false, setOpen: () => {} });

export function AlertDialog({ open: openProp, defaultOpen = false, onOpenChange, children }) {
  const [internal, setInternal] = useState(defaultOpen);
  const open = openProp !== undefined ? openProp : internal;
  const setOpen = (v) => {
    if (openProp === undefined) setInternal(v);
    onOpenChange?.(v);
  };
  return <AlertDialogCtx.Provider value={{ open, setOpen }}>{children}</AlertDialogCtx.Provider>;
}
export function AlertDialogTrigger({ render, children, onClick, className, ...props }) {
  const { setOpen } = useContext(AlertDialogCtx);
  if (render) return <span onClick={(e) => { onClick?.(e); setOpen(true); }} className="inline-flex cursor-pointer">{render}</span>;
  return <button type="button" onClick={(e) => { onClick?.(e); setOpen(true); }} className={cn('cursor-pointer', className)} {...props}>{children}</button>;
}
export function AlertDialogPopup({ className, children, ...props }) {
  const { open, setOpen } = useContext(AlertDialogCtx);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setOpen(false)}>
      <div className={cn('w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xl', className)} onClick={(e) => e.stopPropagation()} {...props}>
        {children}
      </div>
    </div>
  );
}
export const AlertDialogContent = AlertDialogPopup;
export function AlertDialogHeader({ className, ...props }) { return <div className={cn('flex flex-col gap-1', className)} {...props} />; }
export function AlertDialogFooter({ className, ...props }) { return <div className={cn('mt-4 flex justify-end gap-2', className)} {...props} />; }
export function AlertDialogTitle({ className, ...props }) { return <h3 className={cn('text-sm font-semibold m-0', className)} {...props} />; }
export function AlertDialogDescription({ className, ...props }) { return <p className={cn('text-xs text-muted-foreground m-0', className)} {...props} />; }
export function AlertDialogClose({ render, children, onClick, ...props }) {
  const { setOpen } = useContext(AlertDialogCtx);
  if (render) return <span onClick={(e) => { onClick?.(e); setOpen(false); }} className="inline-flex cursor-pointer">{render}</span>;
  return <button type="button" onClick={(e) => { onClick?.(e); setOpen(false); }} {...props}>{children}</button>;
}
export const AlertDialogAction = AlertDialogClose;
export const AlertDialogCancel = AlertDialogClose;
