import * as React from 'react';

export function useComposedRef(externalRef) {
  const internalRef = React.useRef(null);
  const setRef = React.useCallback(
    node => {
      internalRef.current = node;
      if (!externalRef) return undefined;
      if (typeof externalRef === 'function') return externalRef(node);
      externalRef.current = node;
      return undefined;
    },
    [externalRef]
  );
  return [internalRef, setRef];
}

export function useMergedRef(...refs) {
  return React.useCallback(node => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === 'function') ref(node);
      else ref.current = node;
    }
  }, refs);
}

export default useComposedRef;
