import { useDebounce } from '../use-debounce';
import { act, renderHook } from '@/tests/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

describe('useDebounce', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('updates the debounced value after the delay', () => {
    vi.useFakeTimers();

    const { result, rerender } = renderHook(
      ({ value, delay }: { value: string; delay: number }) =>
        useDebounce(value, delay),
      {
        initialProps: { value: 'a', delay: 200 },
      },
    );

    expect(result.current).toBe('a');

    rerender({ value: 'b', delay: 200 });

    act(() => {
      vi.advanceTimersByTime(199);
    });

    expect(result.current).toBe('a');

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(result.current).toBe('b');
  });
});
