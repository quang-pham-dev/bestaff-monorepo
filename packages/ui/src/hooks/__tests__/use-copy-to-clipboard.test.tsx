import { useCopyToClipboard } from '../use-copy-to-clipboard';
import { act, renderHook } from '@/tests/test-utils';
import {
  afterAll,
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

describe('useCopyToClipboard', () => {
  const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

  beforeEach(() => {
    warnSpy.mockClear();
  });

  afterEach(() => {
    // Reset clipboard using defineProperty instead of delete (TypeScript complains about delete on non-optional)
    Object.defineProperty(navigator, 'clipboard', {
      value: undefined,
      configurable: true,
      writable: true,
    });
  });

  afterAll(() => {
    warnSpy.mockRestore();
  });

  it('returns false when clipboard is unavailable', async () => {
    const { result } = renderHook(() => useCopyToClipboard());

    let success = false;
    await act(async () => {
      success = await result.current[1]('text');
    });

    expect(success).toBe(false);
    expect(result.current[0]).toBeNull();
    expect(warnSpy).toHaveBeenCalled();
  });

  it('updates state when copy succeeds', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const { result } = renderHook(() => useCopyToClipboard());

    let success = false;
    await act(async () => {
      success = await result.current[1]('hello');
    });

    expect(writeText).toHaveBeenCalledWith('hello');
    expect(success).toBe(true);
    expect(result.current[0]).toBe('hello');
  });

  it('resets state when copy fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('nope'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const { result } = renderHook(() => useCopyToClipboard());

    let success = true;
    await act(async () => {
      success = await result.current[1]('fail');
    });

    expect(success).toBe(false);
    expect(result.current[0]).toBeNull();
    expect(warnSpy).toHaveBeenCalled();
  });
});
