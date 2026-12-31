import { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

const ComposerCtx = createContext({
  text: '',
  setText: () => {},
  triggers: [],
  open: false,
  setOpen: () => {},
  activeItems: [],
  submit: () => {},
  insertItem: () => {},
});

export function useComposerContext() {
  return useContext(ComposerCtx);
}

export function useComposerFilter() {
  return {
    contains: (item, query) => {
      if (!query) return true;
      const lbl = typeof item === 'string' ? item : (item?.label || item?.id || '');
      return String(lbl).toLowerCase().includes(String(query).toLowerCase());
    },
    startsWith: (item, query) => {
      if (!query) return true;
      const lbl = typeof item === 'string' ? item : (item?.label || item?.id || '');
      return String(lbl).toLowerCase().startsWith(String(query).toLowerCase());
    },
  };
}

export function getComposerText(value) {
  if (typeof value === 'string') return value;
  if (!Array.isArray(value)) return '';
  return value.map((v) => (typeof v === 'string' ? v : (v?.label || v?.text || v?.value || ''))).join('');
}

export function Composer({ value, defaultValue = [], onValueChange, onSubmit, triggers = [], className, children, ...props }) {
  const [internalText, setInternalText] = useState(getComposerText(value ?? defaultValue));
  const [open, setOpen] = useState(false);

  const text = value !== undefined ? getComposerText(value) : internalText;
  const setText = (t) => {
    setInternalText(t);
    onValueChange?.(t ? [t] : []);
  };
  const activeItems = triggers.flatMap((tr) => tr?.items || []);

  const submit = () => {
    if (!text.trim()) return;
    onSubmit?.([text]);
    setText('');
    setOpen(false);
  };

  const insertItem = (item) => {
    const lbl = typeof item === 'string' ? item : (item?.label || item?.id || '');
    setText(`${text}${text && !text.endsWith(' ') ? ' ' : ''}@${lbl} `);
    setOpen(false);
  };

  return (
    <ComposerCtx.Provider value={{ text, setText, triggers, open, setOpen, activeItems, submit, insertItem }}>
      <div
        data-slot="composer"
        className={cn('relative flex w-full flex-col rounded-xl border border-input bg-background p-2 shadow-xs', className)}
        {...props}
      >
        {children}
      </div>
    </ComposerCtx.Provider>
  );
}

export function ComposerInput({ className, placeholder = 'Write a message…', onKeyDown, ...props }) {
  const { text, setText, setOpen, submit } = useContext(ComposerCtx);
  return (
    <textarea
      rows={2}
      value={text}
      placeholder={placeholder}
      onChange={(e) => {
        const v = e.target.value;
        setText(v);
        setOpen(v.includes('@') || v.includes('/'));
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key === 'Enter' && !e.shiftKey && !e.defaultPrevented) {
          e.preventDefault();
          submit();
        }
      }}
      className={cn('w-full resize-none bg-transparent text-xs outline-none placeholder:text-muted-foreground', className)}
      {...props}
    />
  );
}

export function ComposerPopup({ className, children, ...props }) {
  const { open } = useContext(ComposerCtx);
  if (!open) return null;
  return (
    <div
      data-slot="composer-popup"
      className={cn('mt-1 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md', className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function ComposerList({ className, children, ...props }) {
  const { activeItems } = useContext(ComposerCtx);
  if (typeof children === 'function') {
    return <div className={cn('flex max-h-36 flex-col gap-0.5 overflow-y-auto', className)} {...props}>{activeItems.map(children)}</div>;
  }
  return <div className={cn('flex max-h-36 flex-col gap-0.5 overflow-y-auto', className)} {...props}>{children}</div>;
}

export function ComposerItem({ value, className, children, onClick, ...props }) {
  const { insertItem } = useContext(ComposerCtx);
  return (
    <button
      type="button"
      onClick={(e) => {
        onClick?.(e);
        insertItem(value);
      }}
      className={cn('flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-left text-xs hover:bg-accent', className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ComposerStatus({ className, children, ...props }) {
  return <div className={cn('px-2 py-1 text-[10px] text-muted-foreground', className)} {...props}>{children}</div>;
}

export function ComposerActions({ className, children, ...props }) {
  return <div className={cn('mt-1.5 flex items-center justify-between gap-2', className)} {...props}>{children}</div>;
}

export function ComposerActionGroup({ align = 'start', className, children, ...props }) {
  return (
    <div
      className={cn('flex items-center gap-1', align === 'end' && 'ml-auto', className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function ComposerSubmit({ render, className, children, onClick, ...props }) {
  const { submit } = useContext(ComposerCtx);
  if (render) {
    return (
      <span
        onClick={(e) => {
          onClick?.(e);
          submit();
        }}
        className="inline-flex cursor-pointer"
      >
        {render}
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={(e) => {
        onClick?.(e);
        submit();
      }}
      className={cn('inline-flex h-7 items-center justify-center rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground cursor-pointer', className)}
      {...props}
    >
      {children || 'Send'}
    </button>
  );
}

export function ComposerToken({ className, children, ...props }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded bg-sky-500/20 px-1.5 py-0.5 text-[11px] text-sky-200', className)} {...props}>
      {children}
    </span>
  );
}
