import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LoadingButton({ loading = false, disabled, children, className, asChild, ...props }) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={cn(
        'inline-flex h-8 items-center justify-center gap-2 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer',
        className
      )}
      {...props}
    >
      {loading ? <Loader2 className="size-3.5 animate-spin" /> : null}
      {children}
    </button>
  );
}

export default LoadingButton;
