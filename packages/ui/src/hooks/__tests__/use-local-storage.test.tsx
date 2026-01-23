import { useLocalStorage } from '../use-local-storage';
import { act, renderHook } from '@/tests/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('useLocalStorage', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('reads the stored value on mount', () => {
    localStorage.setItem('name', JSON.stringify('Quang'));

    const { result } = renderHook(() => useLocalStorage('name', 'Guest'));

    expect(result.current[0]).toBe('Quang');
  });

  it('falls back to initial value when storage throws', () => {
    // Save original localStorage
    const originalLocalStorage = window.localStorage;
    const getItemMock = vi.fn().mockImplementation(() => {
      throw new Error('read error');
    });

    // Create a mock localStorage object
    const mockStorage = {
      getItem: getItemMock,
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
      length: 0,
      key: vi.fn(),
    };

    // Replace window.localStorage entirely
    Object.defineProperty(window, 'localStorage', {
      value: mockStorage,
      configurable: true,
      writable: true,
    });

    const { result } = renderHook(() => useLocalStorage('broken', 'default'));

    expect(result.current[0]).toBe('default');
    expect(getItemMock).toHaveBeenCalled();

    // Restore original localStorage
    Object.defineProperty(window, 'localStorage', {
      value: originalLocalStorage,
      configurable: true,
      writable: true,
    });
  });

  it('persists updates to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('theme', 'light'));

    act(() => {
      result.current[1]('dark');
    });

    expect(result.current[0]).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('"dark"');
  });

  it('accepts functional updates', () => {
    const { result } = renderHook(() => useLocalStorage('count', 1));

    act(() => {
      result.current[1]((prev) => prev + 1);
    });

    expect(result.current[0]).toBe(2);
    expect(localStorage.getItem('count')).toBe('2');
  });

  it('listens to storage events from other tabs', () => {
    const { result } = renderHook(() => useLocalStorage('token', 'initial'));

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'token',
          newValue: JSON.stringify('updated'),
        }),
      );
    });

    expect(result.current[0]).toBe('updated');
  });

  it('ignores storage events for different keys', () => {
    const { result } = renderHook(() => useLocalStorage('myKey', 'initial'));

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'otherKey',
          newValue: JSON.stringify('different'),
        }),
      );
    });

    // Value should remain unchanged
    expect(result.current[0]).toBe('initial');
  });

  it('ignores storage events with null newValue', () => {
    const { result } = renderHook(() =>
      useLocalStorage('clearable', 'initial'),
    );

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'clearable',
          newValue: null,
        }),
      );
    });

    // Value should remain unchanged when newValue is null
    expect(result.current[0]).toBe('initial');
  });

  it('logs a warning and keeps current value when setItem throws', () => {
    const warnSpy = vi.spyOn(console, 'warn');
    const originalLocalStorage = window.localStorage;

    // Create mock with throwing setItem
    const setItemMock = vi.fn().mockImplementation(() => {
      throw new Error('Storage full');
    });
    const mockStorage = {
      getItem: vi.fn().mockReturnValue(null),
      setItem: setItemMock,
      removeItem: vi.fn(),
      clear: vi.fn(),
      length: 0,
      key: vi.fn(),
    };

    Object.defineProperty(window, 'localStorage', {
      value: mockStorage,
      configurable: true,
      writable: true,
    });

    const { result } = renderHook(() =>
      useLocalStorage('fullStorage', 'default'),
    );

    act(() => {
      result.current[1]('newValue');
    });

    // State should still update even if storage fails
    expect(result.current[0]).toBe('newValue');
    expect(warnSpy).toHaveBeenCalled();

    // Restore
    Object.defineProperty(window, 'localStorage', {
      value: originalLocalStorage,
      configurable: true,
      writable: true,
    });
  });
});
