'use client';

import { useEffect, useState } from 'react';

/**
 * A hook that returns whether the component has mounted.
 * Useful for preventing hydration mismatches and client-only rendering.
 *
 * @returns Whether the component has mounted
 *
 * @example
 * ```tsx
 * const isMounted = useMounted();
 *
 * // Prevent hydration mismatch for client-only content
 * if (!isMounted) {
 *   return <Skeleton />;
 * }
 *
 * return <ClientOnlyComponent />;
 * ```
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
