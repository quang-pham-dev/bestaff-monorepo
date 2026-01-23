import '@testing-library/jest-dom';
import { beforeAll } from 'vitest';

const createMemoryStorage = () => {
  const store = new Map<string, string>();

  return {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
};

beforeAll(() => {
  if (typeof window === 'undefined') return;

  if (
    !window.localStorage ||
    typeof window.localStorage.setItem !== 'function'
  ) {
    Object.defineProperty(window, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
    });
  }
});
