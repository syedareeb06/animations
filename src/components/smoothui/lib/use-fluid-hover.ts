import * as React from 'react';

export interface ItemRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface UseFluidHoverReturn {
  activeIndex: number | null;
  itemRects: Record<number, ItemRect>;
  isMeasured: boolean;
  sessionRef: React.MutableRefObject<number>;
  registerItem: (index: number, el: HTMLElement | null) => void;
  handlers: {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerLeave: () => void;
  };
}

export function useFluidHover(containerRef: React.RefObject<HTMLElement | null>): UseFluidHoverReturn {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const [itemRects, setItemRects] = React.useState<Record<number, ItemRect>>({});
  const itemsRef = React.useRef<Map<number, HTMLElement>>(new Map());
  const sessionRef = React.useRef(0);

  const measure = React.useCallback(() => {
    const root = containerRef.current;
    if (!root) return;
    const base = root.getBoundingClientRect();
    const next: Record<number, ItemRect> = {};
    itemsRef.current.forEach((el, idx) => {
      const r = el.getBoundingClientRect();
      next[idx] = {
        left: r.left - base.left,
        top: r.top - base.top,
        width: r.width,
        height: r.height,
      };
    });
    setItemRects(next);
  }, [containerRef]);

  const registerItem = React.useCallback((index: number, el: HTMLElement | null) => {
    if (el) itemsRef.current.set(index, el);
    else itemsRef.current.delete(index);
  }, []);

  const onPointerMove = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    measure();
    const root = containerRef.current;
    if (!root) return;
    const base = root.getBoundingClientRect();
    const py = e.clientY - base.top;
    let best: number | null = null;
    let bestDist = Infinity;
    itemsRef.current.forEach((el, idx) => {
      const r = el.getBoundingClientRect();
      const cy = r.top - base.top + r.height / 2;
      const d = Math.abs(py - cy);
      if (d < bestDist) {
        bestDist = d;
        best = idx;
      }
    });
    setActiveIndex(best);
  }, [containerRef, measure]);

  const onPointerLeave = React.useCallback(() => {
    setActiveIndex(null);
    sessionRef.current += 1;
  }, []);

  return {
    activeIndex,
    itemRects,
    isMeasured: Object.keys(itemRects).length > 0,
    sessionRef,
    registerItem,
    handlers: { onPointerMove, onPointerLeave },
  };
}

export function useRegisterFluidHoverItem(
  registerItem: UseFluidHoverReturn['registerItem'] | undefined,
  index: number,
  ref: React.RefObject<HTMLElement | null>
) {
  React.useLayoutEffect(() => {
    if (!registerItem) return;
    registerItem(index, ref.current);
    return () => registerItem(index, null);
  }, [registerItem, index, ref]);
}
