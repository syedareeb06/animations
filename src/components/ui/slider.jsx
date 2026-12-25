import * as React from 'react';
import { cn } from '@/lib/utils';

export function Slider({ value, defaultValue = [50], onValueChange, min = 0, max = 100, step = 1, disabled, className, children, ...props }) {
  const normalize = v => (Array.isArray(v) ? v[0] : (v ?? 50));
  const [inner, setInner] = React.useState(normalize(defaultValue));
  const cur = value !== undefined ? normalize(value) : inner;

  const handleChange = e => {
    const next = Number(e.target.value);
    if (value === undefined) setInner(next);
    onValueChange?.(Array.isArray(value ?? defaultValue) ? [next] : next);
  };

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)} {...props}>
      {children}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={cur}
        disabled={disabled}
        onChange={handleChange}
        className="w-full h-1.5 rounded-full accent-sky-400 cursor-pointer"
      />
    </div>
  );
}

export const SliderValue = ({ className, ...props }) => <span className={cn('text-xs tabular-nums text-slate-400', className)} {...props} />;
export const SliderControl = ({ className, ...props }) => <div className={cn('hidden', className)} {...props} />;
