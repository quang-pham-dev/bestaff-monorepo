'use client';

import { useCallback, useState } from 'react';

type CopiedValue = string | null;
type CopyFn = (text: string) => Promise<boolean>;

/**
 * A hook that provides clipboard copy functionality with status tracking.
 *
 * @returns A tuple of [copiedText, copyToClipboard]
 *
 * @example
 * ```tsx
 * const [copiedText, copy] = useCopyToClipboard();
 *
 * const handleCopy = async () => {
 *   const success = await copy('Text to copy');
 *   if (success) {
 *     toast.success('Copied to clipboard!');
 *   }
 * };
 *
 * return (
 *   <button onClick={handleCopy}>
 *     {copiedText ? 'Copied!' : 'Copy'}
 *   </button>
 * );
 * ```
 */
export function useCopyToClipboard(): [CopiedValue, CopyFn] {
  const [copiedText, setCopiedText] = useState<CopiedValue>(null);

  const copy: CopyFn = useCallback(async (text: string) => {
    if (!navigator?.clipboard) {
      console.warn('Clipboard not supported');
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      return true;
    } catch (error) {
      console.warn('Copy failed', error);
      setCopiedText(null);
      return false;
    }
  }, []);

  return [copiedText, copy];
}
