import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const DrwCtx = React.createContext({ open: false, setOpen: () => {} });

export function Drawer({ open: ctrlOpen, onOpenChange, defaultOpen = false, children }) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = ctrlOpen !== undefined ? ctrlOpen : inner;
  const setOpen = next => {
    if (ctrlOpen === undefined) setInner(next);
    onOpenChange?.(next);
  };
  return <DrwCtx.Provider value={{ open, setOpen }}>{children}</DrwCtx.Provider>;
}

export function DrawerTrigger({ render, asChild, children, onClick, ...props }) {
  const { setOpen } = React.useContext(DrwCtx);
  const handle = e => { setOpen(true); onClick?.(e); };
  if (render && React.isValidElement(render)) return React.cloneElement(render, { onClick: handle, ...props }, children);
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, { onClick: handle, ...props });
  return <button type="button" onClick={handle} className="inline-flex items-center rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" {...props}>{children}</button>;
}

export function DrawerContent({ className, children, ...props }) {
  const { open, setOpen } = React.useContext(DrwCtx);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        onClick={e => e.stopPropagation()}
        className={cn('relative w-full max-w-lg rounded-t-2xl border border-slate-700 bg-slate-950 p-5 text-slate-100 shadow-2xl', className)}
        {...props}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-700" />
        <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute right-3 top-3 border-0 bg-transparent text-slate-400 cursor-pointer">
          <X className="size-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

export const DrawerPopup = DrawerContent;
export const DrawerHeader = ({ className, ...props }) => <div className={cn('mb-3 flex flex-col gap-1', className)} {...props} />;
export const DrawerFooter = ({ className, ...props }) => <div className={cn('mt-4 flex justify-end gap-2', className)} {...props} />;
export const DrawerTitle = ({ className, ...props }) => <h3 className={cn('m-0 text-sm font-semibold text-slate-100', className)} {...props} />;
export const DrawerDescription = ({ className, ...props }) => <p className={cn('m-0 text-xs text-slate-400', className)} {...props} />;
export const DrawerPanel = ({ className, ...props }) => <div className={cn('py-1', className)} {...props} />;
export const DrawerBar = () => <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-slate-700" />;
export function DrawerClose({ render, children, ...props }) {
  const { setOpen } = React.useContext(DrwCtx);
  if (render && React.isValidElement(render)) return React.cloneElement(render, { onClick: () => setOpen(false), ...props }, children);
  return <button type="button" onClick={() => setOpen(false)} className="border-0 bg-transparent text-xs text-slate-300 cursor-pointer" {...props}>{children}</button>;
}
export function DrawerPortal({ children }) { return <>{children}</>; }
export function DrawerOverlay() { return null; }
export const DrawerSwipeArea = ({ className, ...props }) => <div className={cn('hidden', className)} {...props} />;

export function DrawerMenu({ className, children, ...props }) { return <div data-slot="drawer-menu" className={cn('flex flex-col gap-0.5', className)} {...props}>{children}</div>; }
export function DrawerMenuGroup({ className, children, ...props }) { return <div className={cn('py-1', className)} {...props}>{children}</div>; }
export function DrawerMenuGroupLabel({ className, children, ...props }) { return <div className={cn('px-2 py-1 text-[10px] font-medium text-muted-foreground', className)} {...props}>{children}</div>; }
export function DrawerMenuItem({ className, children, ...props }) { return <button type="button" className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-accent cursor-pointer', className)} {...props}>{children}</button>; }
export function DrawerMenuCheckboxItem({ className, checked, children, ...props }) { return <button type="button" className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-accent cursor-pointer', className)} {...props}>{checked ? '✓ ' : ''}{children}</button>; }
export function DrawerMenuRadioGroup({ children, ...props }) { return <div {...props}>{children}</div>; }
export function DrawerMenuRadioItem({ className, children, ...props }) { return <button type="button" className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-accent cursor-pointer', className)} {...props}>{children}</button>; }
export function DrawerMenuSeparator({ className, ...props }) { return <div className={cn('my-1 h-px bg-border', className)} {...props} />; }
export function DrawerMenuTrigger({ className, children, ...props }) { return <button type="button" className={cn('flex w-full items-center justify-between rounded px-2 py-1.5 text-xs hover:bg-accent cursor-pointer', className)} {...props}>{children}</button>; }
