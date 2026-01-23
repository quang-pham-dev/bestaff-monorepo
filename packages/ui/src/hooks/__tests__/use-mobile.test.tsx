import { useIsMobile } from '../use-mobile';
import { act, renderHook, waitFor } from '@/tests/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('useIsMobile', () => {
  let originalMatchMedia: typeof window.matchMedia;
  let changeHandler: (() => void) | null = null;

  beforeEach(() => {
    originalMatchMedia = window.matchMedia;
    changeHandler = null;

    window.matchMedia = vi.fn().mockImplementation(() => {
      return {
        addEventListener: (_event: string, handler: () => void) => {
          changeHandler = handler;
        },
        removeEventListener: (_event: string, handler: () => void) => {
          if (changeHandler === handler) {
            changeHandler = null;
          }
        },
      } as MediaQueryList;
    });
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it('returns true when viewport is below breakpoint', async () => {
    Object.defineProperty(window, 'innerWidth', {
      value: 500,
      configurable: true,
    });

    const { result } = renderHook(() => useIsMobile());

    await waitFor(() => expect(result.current).toBe(true));
  });

  it('updates when the viewport changes', async () => {
    Object.defineProperty(window, 'innerWidth', {
      value: 500,
      configurable: true,
    });

    const { result } = renderHook(() => useIsMobile());

    await waitFor(() => expect(result.current).toBe(true));

    act(() => {
      Object.defineProperty(window, 'innerWidth', {
        value: 1200,
        configurable: true,
      });
      changeHandler?.();
    });

    await waitFor(() => expect(result.current).toBe(false));
  });
});
