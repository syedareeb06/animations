export function isHoveringPointer(event: {
  pointerType: string;
  buttons: number;
}): boolean {
  return event.pointerType !== 'touch' && event.buttons === 0;
}

export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}
