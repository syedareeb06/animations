import * as React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Spinner({ className, ...props }) {
  return <Loader2 aria-label="Loading" className={cn('size-4 animate-spin text-sky-400', className)} {...props} />;
}
