import { useScrollLock } from '../use-scroll-lock';
import { renderHook, waitFor } from '@/tests/test-utils';
import { describe, expect, it } from 'vitest';

describe('useScrollLock', () => {
  it('locks and restores body scroll styles', async () => {
    document.body.style.overflow = 'auto';
    document.body.style.paddingRight = '4px';

    const originalOverflow = window.getComputedStyle(document.body).overflow;
    const originalPaddingRight = window.getComputedStyle(
      document.body,
    ).paddingRight;

    Object.defineProperty(window, 'innerWidth', {
      value: 1200,
      configurable: true,
    });

    Object.defineProperty(document.documentElement, 'clientWidth', {
      value: 1180,
      configurable: true,
    });

    const { unmount } = renderHook(() => useScrollLock(true));

    await waitFor(() => {
      expect(document.body.style.overflow).toBe('hidden');
      expect(document.body.style.paddingRight).toBe('20px');
    });

    unmount();

    expect(document.body.style.overflow).toBe(originalOverflow);
    expect(document.body.style.paddingRight).toBe(originalPaddingRight);
  });

  it('does nothing when disabled', async () => {
    document.body.style.overflow = 'auto';

    renderHook(() => useScrollLock(false));

    await waitFor(() => expect(document.body.style.overflow).toBe('auto'));
  });
});
