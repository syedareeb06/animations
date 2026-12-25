import { createContext, useContext } from 'react';

const DirectionContext = createContext('ltr');

export function DirectionProvider({ dir = 'ltr', direction, children }) {
  return <DirectionContext.Provider value={direction || dir}>{children}</DirectionContext.Provider>;
}

export function useDirection(dir) {
  const ctx = useContext(DirectionContext);
  return dir || ctx || 'ltr';
}
