import { createContext, useContext } from 'react';
import { Tooltip as RechartsTooltip, ResponsiveContainer, Legend as RechartsLegend } from 'recharts';
import { cn } from '@/lib/utils';

const ChartConfigContext = createContext({});

export function ChartContainer({ config = {}, className, children, ...props }) {
  const cssVars = {};
  for (const [k, v] of Object.entries(config)) {
    if (v && v.color) cssVars[`--color-${k}`] = v.color;
  }
  return (
    <ChartConfigContext.Provider value={config}>
      <div
        data-slot="chart"
        style={cssVars}
        className={cn('flex aspect-video w-full justify-center text-xs', className)}
        {...props}
      >
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </ChartConfigContext.Provider>
  );
}

export const ChartTooltip = RechartsTooltip;
export const ChartLegend = RechartsLegend;

export function ChartTooltipContent({ active, payload, label, className, hideLabel = false }) {
  const config = useContext(ChartConfigContext);
  if (!active || !payload?.length) return null;
  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-popover px-2.5 py-1.5 text-[11px] text-popover-foreground shadow-md',
        className
      )}
    >
      {!hideLabel && label ? <div className="mb-1 font-semibold">{label}</div> : null}
      <div className="flex flex-col gap-0.5">
        {payload.map((entry, idx) => {
          const itemCfg = config?.[entry.dataKey] || {};
          return (
            <div key={idx} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span
                  className="inline-block size-2 rounded-full"
                  style={{ background: entry.color || itemCfg.color || '#38bdf8' }}
                />
                {itemCfg.label || entry.name || entry.dataKey}
              </span>
              <span className="font-mono font-semibold tabular-nums">{entry.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ChartLegendContent({ payload, className }) {
  const config = useContext(ChartConfigContext);
  if (!payload?.length) return null;
  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-3 pt-1 text-[11px]', className)}>
      {payload.map((item, i) => (
        <span key={i} className="flex items-center gap-1 text-muted-foreground">
          <span className="inline-block size-2 rounded-full" style={{ background: item.color }} />
          {config?.[item.dataKey]?.label || item.value}
        </span>
      ))}
    </div>
  );
}
