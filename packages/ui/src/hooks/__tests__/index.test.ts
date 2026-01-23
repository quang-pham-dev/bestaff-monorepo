import * as hooks from '../index';
import { describe, expect, it } from 'vitest';

describe('hooks index', () => {
  it('re-exports the public hooks', () => {
    expect(hooks.useDebounce).toBeDefined();
    expect(hooks.useLocalStorage).toBeDefined();
    expect(hooks.useClickOutside).toBeDefined();
    expect(hooks.useMediaQuery).toBeDefined();
  });
});
