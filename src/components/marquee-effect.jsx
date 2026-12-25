import { cn } from '@/lib/utils';

export function MarqueeEffect({ children, className, gap = '1rem', reverse = false, ...props }) {
  return (
    <div
      data-slot="marquee-effect"
      className={cn('flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]', className)}
      {...props}
    >
      <div
        className="flex shrink-0 items-center"
        style={{
          gap,
          animation: `marquee-effect-scroll 22s linear infinite ${reverse ? 'reverse' : 'normal'}`,
        }}
      >
        {children}
      </div>
      <style>{`@keyframes marquee-effect-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}

export default MarqueeEffect;
