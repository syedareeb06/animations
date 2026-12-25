import * as React from 'react';
import { cn } from '@/lib/utils';

export const Form = React.forwardRef(function Form({ className, onSubmit, onFormSubmit, errors, ...props }, ref) {
  return (
    <form
      ref={ref}
      className={cn('flex flex-col gap-3', className)}
      onSubmit={e => {
        e.preventDefault();
        onSubmit?.(e);
        if (onFormSubmit) {
          const data = Object.fromEntries(new FormData(e.currentTarget).entries());
          onFormSubmit(data);
        }
      }}
      {...props}
    />
  );
});

export function FormField({ children }) {
  return <>{children}</>;
}

export const FormItem = ({ className, ...props }) => <div className={cn('flex flex-col gap-1.5', className)} {...props} />;
export const FormLabel = ({ className, ...props }) => <label className={cn('text-xs font-medium text-slate-200', className)} {...props} />;
export const FormControl = ({ children }) => <>{children}</>;
export const FormDescription = ({ className, ...props }) => <p className={cn('m-0 text-[11px] text-slate-400', className)} {...props} />;
export const FormMessage = ({ className, children, ...props }) =>
  children ? <p className={cn('m-0 text-[11px] text-rose-400', className)} {...props}>{children}</p> : null;
