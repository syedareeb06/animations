import { cn } from '@/lib/utils';

export function OTPField({ className, children, value, defaultValue, onValueChange, length = 6, ...props }) {
  return (
    <div data-slot="otp-field" className={cn('flex items-center gap-1.5', className)} {...props}>
      {children}
    </div>
  );
}
export function OTPFieldInput({ className, maxLength = 1, ...props }) {
  return (
    <input
      type="text"
      inputMode="numeric"
      maxLength={maxLength}
      data-slot="otp-field-input"
      className={cn(
        'h-9 w-8 rounded-md border border-input bg-background text-center text-sm font-semibold tabular-nums outline-none focus:border-ring',
        className
      )}
      {...props}
    />
  );
}
export function OTPFieldSeparator({ className, children, ...props }) {
  return <span data-slot="otp-field-separator" className={cn('text-muted-foreground text-xs select-none', className)} {...props}>{children || '—'}</span>;
}
