import * as React from 'react';

const KEY_LABELS: Record<string, string> = {
  meta: '⌘',
  mod: '⌘',
  ctrl: 'Ctrl',
  control: 'Ctrl',
  alt: 'Alt',
  option: '⌥',
  shift: '⇧',
  enter: '↵',
  escape: 'Esc',
  esc: 'Esc',
  backspace: '⌫',
  tab: '⇥',
  space: 'Space',
  arrowup: '↑',
  arrowdown: '↓',
  arrowleft: '←',
  arrowright: '→',
};

export function useIsApple(): boolean {
  const [isApple, setIsApple] = React.useState(true);
  React.useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setIsApple(/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent));
    }
  }, []);
  return isApple;
}

export function keyLabel(key: string, isApple = true): string {
  const k = String(key || '').trim().toLowerCase();
  if (k === 'mod' || k === 'meta') return isApple ? '⌘' : 'Ctrl';
  if (k === 'alt' || k === 'option') return isApple ? '⌥' : 'Alt';
  return KEY_LABELS[k] || (key.length === 1 ? key.toUpperCase() : key);
}

export function spokenKey(key: string): string {
  const k = String(key || '').trim().toLowerCase();
  if (k === 'mod' || k === 'meta') return 'Command';
  if (k === 'ctrl') return 'Control';
  return key;
}

export function parseHotkey(hotkey: string): string[] {
  return String(hotkey || '')
    .split('+')
    .map((p) => p.trim())
    .filter(Boolean);
}

export function formatHotkey(hotkey: string, isApple = true): string {
  return parseHotkey(hotkey).map((k) => keyLabel(k, isApple)).join(isApple ? '' : '+');
}

export function matchesHotkey(event: KeyboardEvent, hotkey: string): boolean {
  const parts = parseHotkey(hotkey).map((p) => p.toLowerCase());
  const key = parts[parts.length - 1];
  const needMod = parts.includes('mod') || parts.includes('meta');
  const needCtrl = parts.includes('ctrl') || parts.includes('control');
  const needShift = parts.includes('shift');
  const needAlt = parts.includes('alt') || parts.includes('option');
  if (needMod && !(event.metaKey || event.ctrlKey)) return false;
  if (needCtrl && !event.ctrlKey) return false;
  if (needShift !== event.shiftKey) return false;
  if (needAlt !== event.altKey) return false;
  return event.key.toLowerCase() === key;
}
