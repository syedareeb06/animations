import * as React from 'react';

export function useDrawableStage(_shader?: unknown, _opts?: Record<string, unknown>) {
  const source = React.useRef<HTMLDivElement | null>(null);
  const output = React.useRef<HTMLCanvasElement | null>(null);
  return { source, output, ready: false };
}

export function attachDrawableSource(_el?: HTMLElement | null) {
  return () => {};
}
