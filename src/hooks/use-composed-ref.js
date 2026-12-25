import * as React from 'react';

export function useComposedRef(...refs) {
  return React.useCallback(node => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === 'function') ref(node);
      else ref.current = node;
    }
  }, refs);
}

export const useMergedRef = useComposedRef;
export default useComposedRef;
