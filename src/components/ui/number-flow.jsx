import * as React from 'react';
import { cn } from '@/lib/utils';

export function NumberFlow({ value = 0, format, className, ...props }) {
  const display = format
    ? new Intl.NumberFormat(undefined, format).format(Number(value ?? 0))
    : String(value ?? 0);
  return <span className={cn('tabular-nums', className)} {...props}>{display}</span>;
}

export default NumberFlow;
