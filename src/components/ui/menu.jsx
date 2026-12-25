import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const MenuCtx = React.createContext({ open: false, setOpen: () => {} });

export function Menu({ open: ctrlOpen, onOpenChange, children }) {
  const [inner, setInner] = React.useState(false);
  const open = ctrlOpen !== undefined ? ctrlOpen : inner;
  const setOpen = next => {
    if (ctrlOpen === undefined) setInner(next);
    onOpenChange?.(next);
  };
  return (
    <MenuCtx.Provider value={{ open, setOpen }}>
      <div className="relative inline-block text-left">{children}</div>
    </MenuCtx.Provider>
  );
}

export function MenuTrigger({ render, asChild, children, onClick, ...props }) {
  const { open, setOpen } = React.useContext(MenuCtx);
  const handle = e => { setOpen(!open); onClick?.(e); };
  if (render && React.isValidElement(render)) {
    const resolvedChildren = children !== undefined ? children : render.props?.children;
    return React.cloneElement(render, { onClick: handle, ...props }, resolvedChildren);
  }
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, { onClick: handle, ...props });
  return <button type="button" onClick={handle} className="inline-flex items-center rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" {...props}>{children}</button>;
}

export function MenuPopup({ className, align = 'start', children, ...props }) {
  const { open } = React.useContext(MenuCtx);
  if (!open) return null;
  return (
    <div
      role="menu"
      className={cn(
        'absolute top-full z-50 mt-1 min-w-[10rem] rounded-lg border border-slate-700 bg-slate-900 p-1 text-xs text-slate-100 shadow-2xl',
        align === 'end' ? 'right-0' : 'left-0',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function MenuItem({ className, onClick, variant, disabled, children, ...props }) {
  const { setOpen } = React.useContext(MenuCtx);
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={e => { onClick?.(e); setOpen(false); }}
      className={cn(
        'flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs border-0 bg-transparent text-slate-200 hover:bg-slate-800 cursor-pointer disabled:opacity-50',
        variant === 'destructive' && 'text-rose-400 hover:bg-rose-500/10',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function MenuCheckboxItem({ className, checked, onCheckedChange, children, ...props }) {
  return (
    <MenuItem onClick={() => onCheckedChange?.(!checked)} className={cn('justify-between', className)} {...props}>
      <span>{children}</span>
      {checked ? <Check className="size-3.5 text-sky-400" /> : null}
    </MenuItem>
  );
}

export const MenuRadioGroup = ({ children }) => <div role="group">{children}</div>;
export const MenuRadioItem = ({ className, children, ...props }) => <MenuItem className={className} {...props}>{children}</MenuItem>;
export const MenuGroup = ({ className, ...props }) => <div className={cn('py-0.5', className)} {...props} />;
export const MenuGroupLabel = ({ className, ...props }) => <div className={cn('px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400', className)} {...props} />;
export const MenuSeparator = ({ className, ...props }) => <div className={cn('my-1 h-px bg-slate-800', className)} {...props} />;
export const MenuShortcut = ({ className, ...props }) => <span className={cn('ml-auto text-[10px] text-slate-400', className)} {...props} />;
export const MenuSub = ({ children }) => <>{children}</>;
export const MenuSubTrigger = ({ className, children, ...props }) => <MenuItem className={className} {...props}>{children}</MenuItem>;
export const MenuSubPopup = ({ className, ...props }) => <div className={cn('pl-2', className)} {...props} />;
export const MenuPortal = ({ children }) => <>{children}</>;
export function MenuCreateHandle() { return { _listeners: new Set() }; }
export function MenuLinkItem({ className, render, children, href = '#', ...props }) {
  if (render && React.isValidElement(render)) {
    const resolvedChildren = children !== undefined ? children : render.props?.children;
    return React.cloneElement(render, { className: cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs text-slate-200 hover:bg-slate-800 no-underline', className), ...props }, resolvedChildren);
  }
  return <a href={href} className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs text-slate-200 hover:bg-slate-800 no-underline', className)} {...props}>{children}</a>;
}
