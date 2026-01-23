import { useTheme } from '../use-theme';
import { describe, expect, it } from 'vitest';

describe('useTheme', () => {
  it('exports the next-themes hook', () => {
    expect(typeof useTheme).toBe('function');
  });
});
