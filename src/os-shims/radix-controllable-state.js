import { useCallback, useState } from 'react';

export function useControllableState({ prop, defaultProp, onChange }) {
  const [internal, setInternal] = useState(defaultProp);
  const isControlled = prop !== undefined;
  const value = isControlled ? prop : internal;

  const setValue = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(value) : next;
      if (!isControlled) setInternal(resolved);
      if (resolved !== value) onChange?.(resolved);
    },
    [isControlled, onChange, value]
  );

  return [value, setValue];
}
