/**
 * Custom test utilities that ensure consistent React instance usage
 * across all tests.
 *
 * This module creates its own render/renderHook implementations
 * using React and ReactDOM imported directly from the root node_modules
 * to avoid the dual React instances issue.
 */
import { getQueriesForElement } from '@testing-library/dom';
import type { ReactElement, ReactNode } from 'react';
import React from 'react';
import { act as reactAct } from 'react';
import { type Root, createRoot } from 'react-dom/client';
import { afterEach } from 'vitest';

// Re-export useful utilities from @testing-library/dom (not react)
// These don't have React dependency issues
export { waitFor, fireEvent, screen } from '@testing-library/react';

// Container management for cleanup
const containers: Set<HTMLElement> = new Set();
const roots: Map<HTMLElement, Root> = new Map();

/**
 * Cleanup function to unmount all rendered components
 */
export function cleanup(): void {
  containers.forEach((container) => {
    const root = roots.get(container);
    if (root) {
      reactAct(() => {
        root.unmount();
      });
      roots.delete(container);
    }
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });
  containers.clear();
}

// Auto cleanup after each test
afterEach(() => {
  cleanup();
});

/**
 * Wrapper component for tests
 */
function TestWrapper({ children }: { children: ReactNode }): ReactElement {
  return React.createElement(React.Fragment, null, children);
}

/**
 * Use React's act directly to avoid dual React issues
 */
export function act<T>(callback: () => T | Promise<T>): T | Promise<T> {
  return reactAct(callback);
}

type RenderResult = {
  container: HTMLElement;
  rerender: (newUi: ReactElement) => void;
  unmount: () => void;
} & ReturnType<typeof getQueriesForElement>;

/**
 * Custom render function
 */
export function render(
  ui: ReactElement,
  options?: { wrapper?: React.ComponentType<{ children: ReactNode }> },
): RenderResult {
  const container = document.createElement('div');
  document.body.appendChild(container);
  containers.add(container);

  const Wrapper = options?.wrapper || TestWrapper;
  const root = createRoot(container);
  roots.set(container, root);

  const wrappedUi = React.createElement(Wrapper, null, ui);

  reactAct(() => {
    root.render(wrappedUi);
  });

  // Get all query functions from testing-library/dom
  const queries = getQueriesForElement(container);

  return {
    container,
    ...queries,
    rerender: (newUi: ReactElement) => {
      const newWrappedUi = React.createElement(Wrapper, null, newUi);
      reactAct(() => {
        root.render(newWrappedUi);
      });
    },
    unmount: () => {
      reactAct(() => {
        root.unmount();
      });
      roots.delete(container);
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
      containers.delete(container);
    },
  };
}

/**
 * Custom renderHook implementation using React from the same instance
 */
export function renderHook<TResult, TProps = unknown>(
  renderCallback: (props: TProps) => TResult,
  options?: {
    initialProps?: TProps;
    wrapper?: React.ComponentType<{ children: ReactNode }>;
  },
): {
  result: { current: TResult };
  rerender: (props?: TProps) => void;
  unmount: () => void;
} {
  const { initialProps, wrapper: Wrapper = TestWrapper } = options || {};
  const resultRef = { current: undefined as TResult };
  let currentProps = initialProps;

  function TestComponent({
    hookProps,
  }: {
    hookProps: TProps | undefined;
  }): null {
    resultRef.current = renderCallback(hookProps as TProps);
    return null;
  }

  const container = document.createElement('div');
  document.body.appendChild(container);
  containers.add(container);

  const root = createRoot(container);
  roots.set(container, root);

  const renderTree = () =>
    React.createElement(
      Wrapper,
      null,
      React.createElement(TestComponent, { hookProps: currentProps }),
    );

  // Use act to ensure synchronous updates
  reactAct(() => {
    root.render(renderTree());
  });

  return {
    result: resultRef,
    rerender: (newProps?: TProps) => {
      currentProps = newProps ?? currentProps;
      reactAct(() => {
        root.render(renderTree());
      });
    },
    unmount: () => {
      reactAct(() => {
        root.unmount();
      });
      roots.delete(container);
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
      containers.delete(container);
    },
  };
}
