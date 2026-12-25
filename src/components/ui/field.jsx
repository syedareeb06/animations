import * as React from 'react';
import { cn } from '@/lib/utils';

export const Field = React.forwardRef(function Field({ className, name, invalid, disabled, ...props }, ref) {
  return (
    <div
      ref={ref}
      data-slot="field"
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      className={cn('flex flex-col gap-1.5 text-left', className)}
      {...props}
    />
  );
});

export const FieldLabel = React.forwardRef(function FieldLabel({ className, ...props }, ref) {
  return (
    <label
      ref={ref}
      data-slot="field-label"
      className={cn('inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 leading-none', className)}
      {...props}
    />
  );
});

export const FieldDescription = React.forwardRef(function FieldDescription({ className, ...props }, ref) {
  return <p ref={ref} data-slot="field-description" className={cn('m-0 text-[11px] text-slate-400', className)} {...props} />;
});

export const FieldError = React.forwardRef(function FieldError({ className, match, ...props }, ref) {
  return <p ref={ref} role="alert" data-slot="field-error" className={cn('m-0 text-[11px] text-rose-400', className)} {...props} />;
});

export const FieldControl = React.forwardRef(function FieldControl({ className, render, ...props }, ref) {
  if (render && React.isValidElement(render)) {
    return React.cloneElement(render, { ref, className: cn(render.props?.className, className), ...props });
  }
  return (
    <input
      ref={ref}
      className={cn('h-8 w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-sky-400', className)}
      {...props}
    />
  );
});

export function Fieldset({ className, ...props }) {
  return <fieldset className={cn('flex flex-col gap-3 border-0 p-0 m-0', className)} {...props} />;
}

export function FieldsetLegend({ className, ...props }) {
  return <legend className={cn('text-xs font-semibold text-slate-100 mb-1', className)} {...props} />;
}

export const FieldItem = Field;
export const FieldGroup = ({ className, ...props }) => <div className={cn('flex flex-col gap-3', className)} {...props} />;
export const FieldTitle = FieldLabel;
export const FieldContent = ({ className, ...props }) => <div className={cn('flex flex-col gap-0.5', className)} {...props} />;
export const FieldValidity = ({ children }) => (typeof children === 'function' ? children({ validity: {} }) : children ?? null);
export const Label = FieldLabel;
export const Description = FieldDescription;
export const fieldStyles = ({ className } = {}) => cn('flex flex-col gap-1.5 text-left', className);
