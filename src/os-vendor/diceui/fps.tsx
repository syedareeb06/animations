"use client";

import { useIsHydrated } from "@base-ui/utils/hydration";
import { useAnimationFrame } from "@base-ui/utils/useAnimationFrame";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import * as React from "react";
import * as ReactDOM from "react-dom";

const fpsVariants = cva("z-50 flex shrink-0 items-center gap-2 rounded-md border bg-background/80 px-3 py-1 font-mono text-sm text-foreground backdrop-blur-sm", {
  variants: {
    strategy: {
      fixed: "fixed",
      absolute: "absolute",
    },
    position: {
      "top-left": "top-4 [left:--spacing(4)]",
      "top-right": "top-4 [right:--spacing(4)]",
      "bottom-left": "bottom-4 [left:--spacing(4)]",
      "bottom-right": "[right:--spacing(4)] bottom-4",
    },
    status: {
      good: "text-primary",
      warning: "text-orange-500",
      error: "text-destructive",
    },
  },
  defaultVariants: {
    strategy: "fixed",
    position: "top-right",
    status: "good",
  },
});

interface FpsProps
  extends
    React.ComponentProps<"div">,
    Omit<VariantProps<typeof fpsVariants>, "status"> {
  label?: string;
  updateInterval?: number;
  warningThreshold?: number;
  errorThreshold?: number;
  portalContainer?: Element | DocumentFragment | null;
  enabled?: boolean;
}

function Fps({
  strategy = "fixed",
  position = "top-right",
  label,
  updateInterval = 500,
  warningThreshold = 30,
  errorThreshold = 20,
  portalContainer: portalContainerProp,
  enabled = true,
  className,
  ...props
}: FpsProps) {
  const mounted = useIsHydrated();
  const frame = useAnimationFrame();
  const [fps, setFps] = React.useState(0);

  const status =
    fps < errorThreshold
      ? "error"
      : fps < warningThreshold
        ? "warning"
        : "good";

  React.useEffect(() => {
    if (!enabled) return;

    let frameCount = 0;
    let lastTime = performance.now();

    function measureFps() {
      const now = performance.now();
      const delta = now - lastTime;
      frameCount += 1;

      if (delta >= updateInterval) {
        setFps(Math.round((frameCount * 1000) / delta));
        frameCount = 0;
        lastTime = now;
      }

      frame.request(measureFps);
    }

    frame.request(measureFps);

    return frame.cancel;
  }, [enabled, updateInterval, frame]);

  if (!enabled) return null;

  const portalContainer =
    strategy === "absolute"
      ? null
      : (portalContainerProp ?? (mounted ? globalThis.document?.body : null));

  const Comp = (
    <div
      aria-hidden="true"
      data-slot="fps"
      {...props}
      className={cn(fpsVariants({ strategy, position, status }), className)}
    >
      {label && (
        <span data-slot="fps-label" className="text-muted-foreground">
          {label}:
        </span>
      )}
      <span data-slot="fps-value">{fps}</span>
    </div>
  );

  return portalContainer ? ReactDOM.createPortal(Comp, portalContainer) : Comp;
}

export { Fps };
