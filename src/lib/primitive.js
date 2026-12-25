import { composeRenderProps } from 'react-aria-components';
import { twMerge } from 'tailwind-merge';

export function cx(...inputs) {
  const flat = [];
  for (const x of inputs) {
    if (!x) continue;
    if (Array.isArray(x)) flat.push(...x.filter(Boolean));
    else flat.push(x);
  }
  return twMerge(flat.join(' '));
}

export function composeTailwindRenderProps(className, tailwind) {
  return composeRenderProps(className, cn => twMerge(tailwind, cn));
}

export const focusRing = 'outline-offset-2 outline-sky-400 focus-visible:outline-2';
export const focusStyles = focusRing;
