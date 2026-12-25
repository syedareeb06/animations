export function useTheme() {
  return {
    theme: 'dark',
    resolvedTheme: 'dark',
    setTheme: () => {}
  };
}

export function ThemeProvider({ children }) {
  return children;
}
