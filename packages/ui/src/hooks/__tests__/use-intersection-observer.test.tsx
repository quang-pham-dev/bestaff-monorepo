import { useIntersectionObserver } from '../use-intersection-observer';
import { act, renderHook, waitFor } from '@/tests/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type ObserverCallback = IntersectionObserverCallback;

const observeSpy = vi.fn();
const disconnectSpy = vi.fn();
let callback: ObserverCallback | null = null;

class MockIntersectionObserver {
  constructor(cb: ObserverCallback) {
    callback = cb;
  }

  observe = observeSpy;
  disconnect = disconnectSpy;
}

describe('useIntersectionObserver', () => {
  beforeEach(() => {
    observeSpy.mockReset();
    disconnectSpy.mockReset();
    callback = null;
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('observes the node and updates intersection state', async () => {
    const { result } = renderHook(() => useIntersectionObserver());
    const element = document.createElement('div');

    act(() => {
      result.current.ref(element);
    });

    expect(observeSpy).toHaveBeenCalledWith(element);

    act(() => {
      callback?.(
        [
          {
            isIntersecting: true,
          } as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver,
      );
    });

    await waitFor(() => expect(result.current.isIntersecting).toBe(true));
  });

  it('disconnects after first intersect when triggerOnce is true', async () => {
    const { result, rerender } = renderHook(
      ({
        triggerOnce,
        rootMargin,
      }: {
        triggerOnce: boolean;
        rootMargin: string;
      }) => useIntersectionObserver({ triggerOnce, rootMargin }),
      {
        initialProps: { triggerOnce: true, rootMargin: '0px' },
      },
    );

    const element = document.createElement('div');

    act(() => {
      result.current.ref(element);
    });

    act(() => {
      callback?.(
        [
          {
            isIntersecting: true,
          } as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver,
      );
    });

    await waitFor(() => expect(disconnectSpy).toHaveBeenCalledTimes(1));

    rerender({ triggerOnce: true, rootMargin: '1px' });
    expect(disconnectSpy).toHaveBeenCalledTimes(2);
  });

  it('does not start observing when disabled', () => {
    const { result } = renderHook(() =>
      useIntersectionObserver({ enabled: false }),
    );
    const element = document.createElement('div');

    act(() => {
      result.current.ref(element);
    });

    expect(observeSpy).not.toHaveBeenCalled();
  });
});
