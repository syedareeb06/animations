import { useEffect } from 'react';

export function usePreventScroll(isDisabled = false) {
  useEffect(() => {
    if (isDisabled || typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isDisabled]);
}

export default usePreventScroll;
