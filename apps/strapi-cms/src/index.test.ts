import main from './index';
import { describe, expect, it, vi } from 'vitest';

describe('index.ts', () => {
  it('should export an object with register and bootstrap functions', () => {
    expect(main).toBeDefined();
    expect(typeof main).toBe('object');
    expect(typeof main.register).toBe('function');
    expect(typeof main.bootstrap).toBe('function');
  });

  it('should call register function without errors', () => {
    const mockStrapi = {
      log: { info: vi.fn() },
    };

    expect(() => main.register()).not.toThrow();
  });

  it('should call bootstrap function without errors', () => {
    const mockStrapi = {
      log: { info: vi.fn() },
    };

    expect(() => main.bootstrap()).not.toThrow();
  });
});
