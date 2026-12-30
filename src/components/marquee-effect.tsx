import * as React from 'react';
import { cn } from '@/lib/utils';

export function MarqueeEffect({
  children,
  className,
  gap = 32,
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  reverse?: boolean;
  speed?: number;
  speedOnHover?: number;
}) {
  return (
    <div className={cn('relative flex w-full overflow-hidden', className)}>
      <div className="flex shrink-0 items-center animate-marquee" style={{ gap }}>
        {children}
      </div>
    </div>
  );
}

export default MarqueeEffect;
