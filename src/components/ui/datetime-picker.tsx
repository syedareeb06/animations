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
export default DateTimePicker;
