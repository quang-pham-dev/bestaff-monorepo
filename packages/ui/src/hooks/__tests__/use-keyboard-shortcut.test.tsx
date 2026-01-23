import {
  useKeyboardShortcut,
  usePlatformModifier,
} from '../use-keyboard-shortcut';
import { renderHook, waitFor } from '@/tests/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

describe('useKeyboardShortcut', () => {
  it('triggers handler and prevents default for matching shortcut', async () => {
    const onKeyDown = vi.fn();

    renderHook(() =>
      useKeyboardShortcut({
        key: 'k',
        modifiers: ['metaKey'],
        onKeyDown,
      }),
    );

    const event = new KeyboardEvent('keydown', {
      key: 'k',
      metaKey: true,
      bubbles: true,
      cancelable: true,
    });

    window.dispatchEvent(event);

    await waitFor(() => expect(onKeyDown).toHaveBeenCalledTimes(1));
    expect(event.defaultPrevented).toBe(true);
  });

  it('does not trigger when disabled', () => {
    const onKeyDown = vi.fn();

    renderHook(() =>
      useKeyboardShortcut({
        key: 'k',
        onKeyDown,
        enabled: false,
      }),
    );

    const event = new KeyboardEvent('keydown', {
      key: 'k',
      bubbles: true,
    });

    window.dispatchEvent(event);

    expect(onKeyDown).not.toHaveBeenCalled();
  });

  it('respects preventDefault = false', async () => {
    const onKeyDown = vi.fn();

    renderHook(() =>
      useKeyboardShortcut({
        key: 'Escape',
        onKeyDown,
        preventDefault: false,
      }),
    );

    const event = new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
      cancelable: true,
    });

    window.dispatchEvent(event);

    await waitFor(() => expect(onKeyDown).toHaveBeenCalledTimes(1));
    expect(event.defaultPrevented).toBe(false);
  });
});

describe('usePlatformModifier', () => {
  const originalPlatform = navigator.platform;

  afterEach(() => {
    Object.defineProperty(navigator, 'platform', {
      value: originalPlatform,
      configurable: true,
    });
  });

  it('returns metaKey on macOS', async () => {
    Object.defineProperty(navigator, 'platform', {
      value: 'MacIntel',
      configurable: true,
    });

    const { result } = renderHook(() => usePlatformModifier());

    await waitFor(() => expect(result.current).toBe('metaKey'));
  });

  it('returns ctrlKey on non-macOS', async () => {
    Object.defineProperty(navigator, 'platform', {
      value: 'Win32',
      configurable: true,
    });

    const { result } = renderHook(() => usePlatformModifier());

    await waitFor(() => expect(result.current).toBe('ctrlKey'));
  });
});
