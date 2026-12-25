import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const AccCtx = React.createContext({ open: [], toggle: () => {} });
const ItemCtx = React.createContext({ value: '' });

export function Accordion({ type = 'single', defaultValue, value, onValueChange, className, children, ...props }) {
  const normalize = v => (Array.isArray(v) ? v : v ? [v] : []);
  const [inner, setInner] = React.useState(normalize(defaultValue));
  const open = value !== undefined ? normalize(value) : inner;

  const toggle = id => {
    let next;
    if (type === 'multiple') {
      next = open.includes(id) ? open.filter(x => x !== id) : [...open, id];
    } else {
      next = open.includes(id) ? [] : [id];
    }
    if (value === undefined) setInner(next);
    onValueChange?.(type === 'multiple' ? next : (next[0] || ''));
  };

  return (
    <AccCtx.Provider value={{ open, toggle }}>
      <div className={cn('divide-y divide-slate-800', className)} {...props}>{children}</div>
    </AccCtx.Provider>
  );
}

export function AccordionItem({ value, className, children, ...props }) {
  return (
    <ItemCtx.Provider value={{ value }}>
      <div className={cn('py-2', className)} {...props}>{children}</div>
    </ItemCtx.Provider>
  );
}

export function AccordionTrigger({ className, children, ...props }) {
  const { open, toggle } = React.useContext(AccCtx);
  const { value } = React.useContext(ItemCtx);
  const isOpen = open.includes(value);
  return (
    <button
      type="button"
      onClick={() => toggle(value)}
      aria-expanded={isOpen}
      className={cn(
        'flex w-full items-center justify-between gap-2 bg-transparent py-1.5 text-left text-xs font-medium text-slate-100 border-0 cursor-pointer',
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown className={cn('size-3.5 shrink-0 text-slate-400 transition-transform', isOpen && 'rotate-180')} />
    </button>
  );
}

export function AccordionContent({ className, children, ...props }) {
  const { open } = React.useContext(AccCtx);
  const { value } = React.useContext(ItemCtx);
  if (!open.includes(value)) return null;
  return <div className={cn('pb-2 text-xs text-slate-400', className)} {...props}>{children}</div>;
}

export function AccordionStreamingContent({ text = '', speed = 14, startDelay = 80, className, ...props }) {
  const { open } = React.useContext(AccCtx);
  const { value } = React.useContext(ItemCtx);
  const isOpen = open.includes(value);
  const [shown, setShown] = React.useState(0);

  React.useEffect(() => {
    if (!isOpen) { setShown(0); return; }
    let i = 0;
    let t;
    const step = () => {
      i += 1;
      setShown(i);
      if (i < text.length) t = setTimeout(step, speed);
    };
    t = setTimeout(step, startDelay);
    return () => clearTimeout(t);
  }, [isOpen, text, speed, startDelay]);

  if (!isOpen) return null;
  return (
    <div className={cn('pb-2 text-xs text-slate-400 relative', className)} {...props}>
      <span aria-hidden="true" className="invisible">{text}</span>
      <span className="absolute inset-0 pb-2">{text.slice(0, shown)}{shown < text.length ? '▍' : ''}</span>
    </div>
  );
}

export const AccordionPanel = AccordionContent;
