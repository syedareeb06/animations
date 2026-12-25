import { clsx } from 'clsx';
import { twJoin, twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export { twJoin, twMerge };
