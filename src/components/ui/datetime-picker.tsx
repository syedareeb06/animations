import * as React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export type DateTimePickerRef = {
  focus?: () => void;
};

export interface DateTimePickerProps {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  disabled?: boolean;
  hourCycle?: 12 | 24;
  placeholder?: string;
  yearRange?: number;
  displayFormat?: { hour24?: string; hour12?: string };
  granularity?: 'day' | 'hour' | 'minute' | 'second';
  locale?: unknown;
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  showWeekNumber?: boolean;
  showOutsideDays?: boolean;
  className?: string;
  jsDate?: Date;
  onJsDateChange?: (date: Date | undefined) => void;
}

export const DateTimePicker = React.forwardRef<HTMLButtonElement, DateTimePickerProps>(
  (
    {
      value,
      onChange,
      disabled,
      hourCycle = 24,
      placeholder = 'Pick a date',
      displayFormat,
      granularity = 'minute',
      weekStartsOn,
      showWeekNumber,
      showOutsideDays = true,
      className,
    },
    ref
  ) => {
    const [internalDate, setInternalDate] = React.useState<Date | undefined>(value);
    const active = value ?? internalDate;

    const fmt =
      hourCycle === 12
        ? displayFormat?.hour12 || (granularity === 'day' ? 'PP' : 'PPP hh:mm a')
        : displayFormat?.hour24 || (granularity === 'day' ? 'PP' : 'PPP HH:mm');

    let label = placeholder;
    if (active instanceof Date && !Number.isNaN(active.getTime())) {
      try {
        label = format(active, fmt);
      } catch {
        label = active.toLocaleDateString();
      }
    }

    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn(
              'w-full justify-start text-left font-normal gap-2 text-xs',
              !active && 'text-muted-foreground',
              className
            )}
          >
            <CalendarIcon className="h-3.5 w-3.5 opacity-70" />
            <span className="truncate">{label}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-2" align="start">
          <DayPicker
            mode="single"
            selected={active}
            onSelect={(d) => {
              setInternalDate(d);
              onChange?.(d);
            }}
            weekStartsOn={weekStartsOn}
            showWeekNumber={showWeekNumber}
            showOutsideDays={showOutsideDays}
          />
        </PopoverContent>
      </Popover>
    );
  }
);

DateTimePicker.displayName = 'DateTimePicker';

export interface TimePickerProps {
  date?: Date;
  onChange?: (date: Date | undefined) => void;
  disabled?: boolean;
  className?: string;
}

export function TimePicker({ date, onChange, disabled, className }: TimePickerProps) {
  const [internal, setInternal] = React.useState<Date>(() => date ?? new Date());
  const active = date ?? internal;
  const hh = String(active.getHours()).padStart(2, '0');
  const mm = String(active.getMinutes()).padStart(2, '0');
  const value = `${hh}:${mm}`;

  return (
    <input
      type="time"
      disabled={disabled}
      value={value}
      onChange={(e) => {
        const [h, m] = e.target.value.split(':').map(Number);
        if (!Number.isNaN(h) && !Number.isNaN(m)) {
          const next = new Date(active);
          next.setHours(h, m, 0, 0);
          setInternal(next);
          onChange?.(next);
        }
      }}
      className={cn(
        'flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
    />
  );
}

export default DateTimePicker;
