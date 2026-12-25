import * as React from 'react';

export function useInvalidShake() {
  const [shaking, setShaking] = React.useState(false);
  const trigger = React.useCallback(() => {
    setShaking(true);
    setTimeout(() => setShaking(false), 350);
  }, []);
  return { shaking, isShaking: shaking, trigger, triggerShake: trigger, className: shaking ? 'animate-pulse' : '' };
}

export default useInvalidShake;
