import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import { useAnimationControls } from 'motion/react';

const AnimateIconContext = createContext({
  controls: undefined,
  animation: 'default',
});

export function useAnimateIconContext() {
  return useContext(AnimateIconContext);
}

export function getVariants(animations) {
  if (!animations) return {};
  return animations.default || Object.values(animations)[0] || {};
}

export const pathClassName = 'animate-ui-icon-path';

export function IconPathStyle() {
  return (
    <style>{`.${pathClassName} { transition: stroke-dashoffset 0.5s ease, opacity 0.3s ease; }`}</style>
  );
}

export function IconWrapper({ icon: Icon, size = 40, animation = 'default', className, ...props }) {
  const controls = useAnimationControls();
  const mountedRef = useRef(true);

  const trigger = useCallback(() => {
    if (!mountedRef.current) return;
    controls.set('initial');
    void controls.start('animate').catch(() => {});
  }, [controls]);

  useEffect(() => {
    mountedRef.current = true;
    const t0 = setTimeout(trigger, 120);
    const id = setInterval(trigger, 3200);
    return () => {
      mountedRef.current = false;
      clearTimeout(t0);
      clearInterval(id);
    };
  }, [trigger]);

  return (
    <AnimateIconContext.Provider value={{ controls, animation }}>
      <span
        className={['inline-flex items-center justify-center cursor-pointer', className].filter(Boolean).join(' ')}
        onMouseEnter={trigger}
        onClick={trigger}
      >
        <Icon size={size} {...props} />
      </span>
    </AnimateIconContext.Provider>
  );
}
