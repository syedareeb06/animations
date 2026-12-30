import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const SidebarContext = createContext({
  open: true,
  setOpen: () => {},
  toggleSidebar: () => {},
  isMobile: false,
  state: 'expanded',
});

export function useSidebar() {
  return useContext(SidebarContext);
}

export function SidebarProvider({ defaultOpen = true, open: openProp, onOpenChange, className, children, ...props }) {
  const [internal, setInternal] = useState(defaultOpen);
  const open = openProp ?? internal;
  const setOpen = (v) => {
    const next = typeof v === 'function' ? v(open) : v;
    if (openProp === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  const toggleSidebar = () => setOpen((o) => !o);

  return (
    <SidebarContext.Provider value={{ open, setOpen, toggleSidebar, isMobile: false, state: open ? 'expanded' : 'collapsed' }}>
      <div className={cn('flex w-full min-h-[140px]', className)} data-slot="sidebar-provider" {...props}>
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

export function Sidebar({ className, children, ...props }) {
  const { open } = useSidebar();
  return (
    <aside
      data-slot="sidebar"
      data-state={open ? 'expanded' : 'collapsed'}
      className={cn(
        'flex flex-col border-r border-border bg-card text-card-foreground transition-all',
        open ? 'w-56' : 'w-14',
        className
      )}
      {...props}
    >
      {children}
    </aside>
  );
}

export function SidebarHeader({ className, ...props }) {
  return <div data-slot="sidebar-header" className={cn('flex flex-col gap-2 p-2', className)} {...props} />;
}

export function SidebarFooter({ className, ...props }) {
  return <div data-slot="sidebar-footer" className={cn('mt-auto flex flex-col gap-2 p-2', className)} {...props} />;
}

export function SidebarContent({ className, ...props }) {
  return <div data-slot="sidebar-content" className={cn('flex flex-1 flex-col gap-2 overflow-auto p-2', className)} {...props} />;
}

export function SidebarGroup({ className, ...props }) {
  return <div data-slot="sidebar-group" className={cn('flex flex-col gap-1 py-1', className)} {...props} />;
}

export function SidebarGroupLabel({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn('px-2 py-1 text-[11px] font-medium text-muted-foreground', className)}
      {...props}
    />
  );
}

export function SidebarGroupContent({ className, ...props }) {
  return <div data-slot="sidebar-group-content" className={cn('w-full text-sm', className)} {...props} />;
}

export function SidebarMenu({ className, ...props }) {
  return <ul data-slot="sidebar-menu" className={cn('flex flex-col gap-0.5 list-none m-0 p-0', className)} {...props} />;
}

export function SidebarMenuItem({ className, ...props }) {
  return <li data-slot="sidebar-menu-item" className={cn('relative', className)} {...props} />;
}

export function SidebarMenuButton({ asChild, isActive, className, children, ...props }) {
  const cls = cn(
    'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
    isActive && 'bg-accent text-accent-foreground',
    className
  );
  if (asChild && children && typeof children === 'object') {
    return children;
  }
  return (
    <button type="button" data-slot="sidebar-menu-button" className={cls} {...props}>
      {children}
    </button>
  );
}

export function SidebarTrigger({ className, onClick, children, ...props }) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      data-slot="sidebar-trigger"
      onClick={(e) => {
        onClick?.(e);
        toggleSidebar();
      }}
      className={cn('inline-flex items-center justify-center rounded-md border border-border px-2 py-1 text-xs', className)}
      {...props}
    >
      {children || '☰'}
    </button>
  );
}

export function SidebarMenuAction({ asChild, className, children, showOnHover, ...props }) {
  if (asChild && children && typeof children === 'object') {
    return children;
  }
  return (
    <button
      type="button"
      data-slot="sidebar-menu-action"
      className={cn(
        'absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-foreground outline-hidden transition-transform hover:bg-accent hover:text-accent-foreground',
        showOnHover && 'opacity-70 hover:opacity-100',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function SidebarMenuSub({ className, ...props }) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      className={cn('mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-border px-2.5 py-0.5 list-none', className)}
      {...props}
    />
  );
}

export function SidebarMenuSubItem({ className, ...props }) {
  return <li data-slot="sidebar-menu-sub-item" className={cn('relative', className)} {...props} />;
}

export function SidebarMenuSubButton({ asChild, isActive, className, children, size, ...props }) {
  if (asChild && children && typeof children === 'object') {
    return children;
  }
  return (
    <a
      data-slot="sidebar-menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        'flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-xs text-foreground outline-hidden hover:bg-accent hover:text-accent-foreground',
        isActive && 'bg-accent text-accent-foreground',
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}

export function SidebarInset({ className, ...props }) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn('relative flex min-w-0 flex-1 flex-col bg-background', className)}
      {...props}
    />
  );
}
