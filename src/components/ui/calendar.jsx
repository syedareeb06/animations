import { useState } from 'react';
import { addMonths, format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameDay, isSameMonth } from 'date-fns';
import { cn } from '@/lib/utils';

export function Calendar({ mode = 'single', selected, onSelect, className, defaultMonth, ...props }) {
  const [month, setMonth] = useState(defaultMonth || (selected instanceof Date ? selected : new Date()));
  const start = startOfWeek(startOfMonth(month));
  const end = endOfWeek(endOfMonth(month));
  const days = [];
  let cur = start;
  while (cur <= end) {
    days.push(cur);
    cur = addDays(cur, 1);
  }

  const isSelected = (d) => {
    if (!selected) return false;
    if (selected instanceof Date) return isSameDay(d, selected);
    if (Array.isArray(selected)) return selected.some((s) => s instanceof Date && isSameDay(d, s));
    if (selected.from instanceof Date) {
      if (isSameDay(d, selected.from)) return true;
      if (selected.to instanceof Date && d >= selected.from && d <= selected.to) return true;
    }
    return false;
  };

  const handlePick = (d) => {
    if (!onSelect) return;
    if (mode === 'single') onSelect(d);
    else if (mode === 'multiple') {
      const list = Array.isArray(selected) ? selected : [];
      const exists = list.some((s) => isSameDay(s, d));
      onSelect(exists ? list.filter((s) => !isSameDay(s, d)) : [...list, d]);
    } else if (mode === 'range') {
      if (!selected?.from || selected?.to) onSelect({ from: d, to: undefined });
      else onSelect(d < selected.from ? { from: d, to: selected.from } : { from: selected.from, to: d });
    }
  };

  return (
    <div data-slot="calendar" className={cn('w-56 rounded-lg border border-border bg-card p-2 text-card-foreground', className)} {...props}>
      <div className="mb-1.5 flex items-center justify-between px-1">
        <button type="button" onClick={() => setMonth(addMonths(month, -1))} className="rounded px-1.5 py-0.5 text-xs hover:bg-accent cursor-pointer">‹</button>
        <span className="text-xs font-semibold">{format(month, 'MMM yyyy')}</span>
        <button type="button" onClick={() => setMonth(addMonths(month, 1))} className="rounded px-1.5 py-0.5 text-xs hover:bg-accent cursor-pointer">›</button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center text-[9px] text-muted-foreground mb-1">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((w, i) => <span key={i}>{w}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((d, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handlePick(d)}
            className={cn(
              'h-6 w-full rounded text-[10px] tabular-nums cursor-pointer hover:bg-accent',
              !isSameMonth(d, month) && 'opacity-35',
              isSelected(d) && 'bg-primary text-primary-foreground font-bold hover:bg-primary'
            )}
          >
            {format(d, 'd')}
          </button>
        ))}
      </div>
    </div>
  );
}
