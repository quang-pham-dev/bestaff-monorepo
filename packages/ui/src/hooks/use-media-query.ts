'use client';

import { useEffect, useState } from 'react';

/**
 * A hook that listens to a CSS media query and returns whether it matches.
 *
 * @param query - The media query string to match against
 * @returns Whether the media query matches
 *
 * @example
 * ```tsx
 * const isDesktop = useMediaQuery('(min-width: 1024px)');
 * const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
 * const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
 *
 * if (isDesktop) {
 *   // Render desktop-specific UI
 * }
 * ```
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    // SSR support
    if (typeof window === 'undefined') {
      return;
    }

    const mql = window.matchMedia(query);

    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Set initial value
    setMatches(mql.matches);

    // Modern browsers
    mql.addEventListener('change', handleChange);

    return () => {
      mql.removeEventListener('change', handleChange);
    };
  }, [query]);

  return matches;
}

/**
 * Hook for matching Tailwind sm breakpoint (>= 640px)
 */
export function useBreakpointSm(): boolean {
  return useMediaQuery('(min-width: 640px)');
}

/**
 * Hook for matching Tailwind md breakpoint (>= 768px)
 */
export function useBreakpointMd(): boolean {
  return useMediaQuery('(min-width: 768px)');
}

/**
 * Hook for matching Tailwind lg breakpoint (>= 1024px)
 */
export function useBreakpointLg(): boolean {
  return useMediaQuery('(min-width: 1024px)');
}

/**
 * Hook for matching Tailwind xl breakpoint (>= 1280px)
 */
export function useBreakpointXl(): boolean {
  return useMediaQuery('(min-width: 1280px)');
}

/**
 * Hook for matching Tailwind 2xl breakpoint (>= 1536px)
 */
export function useBreakpoint2xl(): boolean {
  return useMediaQuery('(min-width: 1536px)');
}
