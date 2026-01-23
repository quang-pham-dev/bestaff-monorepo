import {
  useBreakpoint2xl,
  useBreakpointLg,
  useBreakpointMd,
  useBreakpointSm,
  useBreakpointXl,
  useMediaQuery,
} from '../use-media-query';
import { act, renderHook, waitFor } from '@/tests/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('useMediaQuery', () => {
  let originalMatchMedia: typeof window.matchMedia;
  let currentMatches = false;
  const listeners = new Set<(event: MediaQueryListEvent) => void>();

  beforeEach(() => {
    originalMatchMedia = window.matchMedia;
    currentMatches = false;
    listeners.clear();

    window.matchMedia = vi.fn().mockImplementation((query: string) => {
      return {
        media: query,
        matches: currentMatches,
        addEventListener: (
          _event: string,
          handler: (e: MediaQueryListEvent) => void,
        ) => {
          listeners.add(handler);
        },
        removeEventListener: (
          _event: string,
          handler: (e: MediaQueryListEvent) => void,
        ) => {
          listeners.delete(handler);
        },
      } as MediaQueryList;
    });
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    vi.restoreAllMocks();
  });

  it('returns the current match and updates on changes', async () => {
    const { result } = renderHook(() => useMediaQuery('(min-width: 1024px)'));

    expect(result.current).toBe(false);

    act(() => {
      currentMatches = true;
      listeners.forEach((handler) =>
        handler({ matches: true } as MediaQueryListEvent),
      );
    });

    await waitFor(() => expect(result.current).toBe(true));
  });

  it('uses the correct breakpoint queries for sm and lg', () => {
    renderHook(() => useBreakpointSm());
    renderHook(() => useBreakpointLg());

    expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 640px)');
    expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 1024px)');
  });

  it('uses the correct breakpoint query for md', () => {
    renderHook(() => useBreakpointMd());
    expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 768px)');
  });

  it('uses the correct breakpoint query for xl', () => {
    renderHook(() => useBreakpointXl());
    expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 1280px)');
  });

  it('uses the correct breakpoint query for 2xl', () => {
    renderHook(() => useBreakpoint2xl());
    expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 1536px)');
  });
});
