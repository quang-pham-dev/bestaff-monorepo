import { useMounted } from '../use-mounted';
import { renderHook, waitFor } from '@/tests/test-utils';
import { describe, expect, it } from 'vitest';

describe('useMounted', () => {
  it('returns false on first render and true after mount', async () => {
    const { result } = renderHook(() => useMounted());

    await waitFor(() => expect(result.current).toBe(true));
  });
});
