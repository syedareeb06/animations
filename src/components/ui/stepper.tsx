import * as React from 'react';
import { cn } from '@/lib/utils';

type StepperCtxValue = {
  activeStep: number;
  setActiveStep: (s: number) => void;
  indicators?: { completed?: React.ReactNode; loading?: React.ReactNode };
};

const StepperCtx = React.createContext<StepperCtxValue>({
  activeStep: 1,
  setActiveStep: () => {},
});

const StepItemCtx = React.createContext<{ step: number; state: 'active' | 'completed' | 'inactive' }>({
  step: 1,
  state: 'inactive',
});

export function Stepper({
  defaultValue = 1,
  value,
  onValueChange,
  indicators,
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  defaultValue?: number;
  value?: number;
  onValueChange?: (s: number) => void;
  indicators?: { completed?: React.ReactNode; loading?: React.ReactNode };
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const activeStep = value ?? inner;
  const setActiveStep = (s: number) => {
    if (value === undefined) setInner(s);
    onValueChange?.(s);
  };
  return (
    <StepperCtx.Provider value={{ activeStep, setActiveStep, indicators }}>
      <div data-slot="stepper" className={cn('w-full', className)} {...props}>
        {children}
      </div>
    </StepperCtx.Provider>
  );
}

export function StepperNav({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="stepper-nav" className={cn('flex items-center justify-between w-full', className)} {...props} />;
}

export function StepperItem({
  step,
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { step: number }) {
  const { activeStep } = React.useContext(StepperCtx);
  const state = step < activeStep ? 'completed' : step === activeStep ? 'active' : 'inactive';
  return (
    <StepItemCtx.Provider value={{ step, state }}>
      <div
        data-slot="stepper-item"
        data-state={state}
        className={cn('group/step flex flex-1 items-center last:flex-none', className)}
        {...props}
      >
        {children}
      </div>
    </StepItemCtx.Provider>
  );
}

export function StepperTrigger({ className, onClick, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { setActiveStep } = React.useContext(StepperCtx);
  const { step, state } = React.useContext(StepItemCtx);
  return (
    <button
      type="button"
      data-slot="stepper-trigger"
      data-state={state}
      onClick={(e) => {
        onClick?.(e);
        setActiveStep(step);
      }}
      className={cn('inline-flex items-center gap-2 focus:outline-none', className)}
      {...props}
    />
  );
}

export function StepperIndicator({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { indicators } = React.useContext(StepperCtx);
  const { state } = React.useContext(StepItemCtx);
  return (
    <div
      data-slot="stepper-indicator"
      data-state={state}
      className={cn(
        'flex h-8 w-8 items-center justify-center rounded-full border border-border text-xs font-medium transition-colors',
        state === 'active' && 'bg-primary text-primary-foreground border-primary',
        state === 'completed' && 'bg-emerald-500 text-white border-emerald-500',
        className
      )}
      {...props}
    >
      {state === 'completed' && indicators?.completed ? indicators.completed : children}
    </div>
  );
}

export function StepperSeparator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { state } = React.useContext(StepItemCtx);
  return (
    <div
      data-slot="stepper-separator"
      data-state={state}
      className={cn('mx-2 h-0.5 flex-1 bg-border', state === 'completed' && 'bg-primary', className)}
      {...props}
    />
  );
}

export function StepperTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h4 className={cn('text-sm font-medium', className)} {...props} />;
}

export function StepperDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-xs text-muted-foreground', className)} {...props} />;
}
