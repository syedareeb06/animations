import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const CtxMenuContext = createContext({ open: false, setOpen: () => {} });

export function ContextMenu({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <CtxMenuContext.Provider value={{ open, setOpen }}>
      <div className="relative inline-block">{children}</div>
    </CtxMenuContext.Provider>
  );
}
export function ContextMenuTrigger({ className, children, render, ...props }) {
  const { setOpen } = useContext(CtxMenuContext);
  return (
    <div
      onContextMenu={(e) => { e.preventDefault(); setOpen((o) => !o); }}
      onClick={() => setOpen((o) => !o)}
      className={cn('cursor-pointer', className)}
      {...props}
    >
      {render || children}
    </div>
  );
}
export function ContextMenuPopup({ className, children, ...props }) {
  const { open } = useContext(CtxMenuContext);
  if (!open) return null;
  return (
    <div className={cn('absolute z-50 mt-1 min-w-40 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg', className)} {...props}>
      {children}
    </div>
  );
}
export function ContextMenuGroup({ className, ...props }) {
  return <div className={cn('py-0.5', className)} {...props} />;
}
export function ContextMenuGroupLabel({ className, ...props }) {
  return <div className={cn('px-2 py-1 text-[10px] font-medium text-muted-foreground', className)} {...props} />;
}
export function ContextMenuItem({ className, ...props }) {
  return <button type="button" className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-accent cursor-pointer', className)} {...props} />;
}
export function ContextMenuLinkItem({ className, ...props }) {
  return <a className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-accent', className)} {...props} />;
}
export function ContextMenuCheckboxItem({ className, checked, children, ...props }) {
  return <button type="button" className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-accent cursor-pointer', className)} {...props}>{checked ? '✓ ' : ''}{children}</button>;
}
export function ContextMenuRadioGroup({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
export function ContextMenuRadioItem({ className, children, ...props }) {
  return <button type="button" className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-accent cursor-pointer', className)} {...props}>{children}</button>;
}
export function ContextMenuSeparator({ className, ...props }) {
  return <div className={cn('my-1 h-px bg-border', className)} {...props} />;
}
export function ContextMenuShortcut({ className, ...props }) {
  return <span className={cn('ml-auto text-[10px] text-muted-foreground', className)} {...props} />;
}
export function ContextMenuSub({ children }) {
  return <div className="relative">{children}</div>;
}
export function ContextMenuSubTrigger({ className, children, ...props }) {
  return <button type="button" className={cn('flex w-full items-center justify-between rounded px-2 py-1.5 text-xs hover:bg-accent cursor-pointer', className)} {...props}>{children} ›</button>;
}
export function ContextMenuSubPopup({ className, ...props }) {
  return <div className={cn('ml-2 rounded border border-border bg-popover p-1', className)} {...props} />;
}
export const ContextMenuContent = ContextMenuPopup;
export const ContextMenuLabel = ContextMenuGroupLabel;
export const ContextMenuSubContent = ContextMenuSubPopup;
