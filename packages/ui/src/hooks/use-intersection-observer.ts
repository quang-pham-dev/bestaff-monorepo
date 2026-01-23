'use client';

import {
  type RefCallback,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

interface UseIntersectionObserverOptions {
  /**
   * The root element for intersection checking.
   * Defaults to the browser viewport.
   */
  root?: Element | null;
  /**
   * Margin around the root element.
   * Can be used to grow or shrink the intersection area.
   */
  rootMargin?: string;
  /**
   * A threshold indicating the percentage of the target's visibility
   * needed to trigger the callback. Can be a single number or an array.
   */
  threshold?: number | number[];
  /**
   * Whether to stop observing once the element is intersecting
   */
  triggerOnce?: boolean;
  /**
   * Whether the observer is enabled
   */
  enabled?: boolean;
}

interface IntersectionResult {
  /**
   * Ref to attach to the element being observed
   */
  ref: RefCallback<Element>;
  /**
   * Whether the element is currently intersecting
   */
  isIntersecting: boolean;
  /**
   * The full IntersectionObserverEntry object (if available)
   */
  entry: IntersectionObserverEntry | null;
}

/**
 * A hook that uses IntersectionObserver to detect when an element
 * enters or leaves the viewport.
 *
 * @example
 * ```tsx
 * const { ref, isIntersecting } = useIntersectionObserver({
 *   threshold: 0.5,
 *   triggerOnce: true,
 * });
 *
 * return (
 *   <div ref={ref}>
 *     {isIntersecting && <AnimatedContent />}
 *   </div>
 * );
 * ```
 */
export function useIntersectionObserver({
  root = null,
  rootMargin = '0px',
  threshold = 0,
  triggerOnce = false,
  enabled = true,
}: UseIntersectionObserverOptions = {}): IntersectionResult {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const [node, setNode] = useState<Element | null>(null);
  const hasTriggered = useRef(false);

  const ref = useCallback((element: Element | null) => {
    setNode(element);
  }, []);

  useEffect(() => {
    if (!enabled || !node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    if (triggerOnce && hasTriggered.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const observerEntry = entries[0];
        if (!observerEntry) return;

        setEntry(observerEntry);

        if (triggerOnce && observerEntry.isIntersecting) {
          hasTriggered.current = true;
          observer.disconnect();
        }
      },
      { root, rootMargin, threshold },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [node, root, rootMargin, threshold, triggerOnce, enabled]);

  return {
    ref,
    isIntersecting: entry?.isIntersecting ?? false,
    entry,
  };
}
