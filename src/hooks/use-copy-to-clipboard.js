import { useCallback, useState } from 'react';

export function useCopyToClipboard({ timeout = 1800, onCopy } = {}) {
  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = useCallback(
    (value) => {
      if (typeof window === 'undefined' || !value) return;
      navigator.clipboard?.writeText(value).catch(() => {});
      setIsCopied(true);
      onCopy?.(value);
      setTimeout(() => setIsCopied(false), timeout);
    },
    [timeout, onCopy]
  );

  return { isCopied, copyToClipboard };
}
