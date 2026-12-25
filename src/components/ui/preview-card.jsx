import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const PrevCtx = createContext({ open: false, setOpen: () => {} });

export function PreviewCard({ children }) {
  const [open, setOpen] = useState(false);
  return <PrevCtx.Provider value={{ open, setOpen }}><span className="relative inline-block">{children}</span></PrevCtx.Provider>;
}
export function PreviewCardTrigger({ render, children, className, ...props }) {
  const { setOpen } = useContext(PrevCtx);
  return (
    <span onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} className={cn('cursor-pointer', className)} {...props}>
      {render || children}
    </span>
  );
}
export function PreviewCardPopup({ className, children, ...props }) {
  const { open } = useContext(PrevCtx);
  if (!open) return null;
  return <div className={cn('absolute z-50 mt-1 w-56 rounded-lg border border-border bg-popover p-3 text-xs shadow-lg', className)} {...props}>{children}</div>;
}
