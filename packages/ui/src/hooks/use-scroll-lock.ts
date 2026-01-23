'use client';

import { useEffect } from 'react';

/**
 * A hook that locks body scroll when active.
 * Useful for modals, sidebars, and overlays that prevent background scrolling.
 *
 * @param enabled - Whether to lock the scroll (default: true)
 *
 * @example
 * ```tsx
 * const [isModalOpen, setIsModalOpen] = useState(false);
 * useScrollLock(isModalOpen);
 *
 * return (
 *   <Modal isOpen={isModalOpen}>
 *     // Modal content - background scroll is locked
 *   </Modal>
 * );
 * ```
 */
export function useScrollLock(enabled: boolean = true): void {
  useEffect(() => {
    if (!enabled) return;

    const originalStyle = window.getComputedStyle(document.body).overflow;
    const originalPaddingRight = window.getComputedStyle(
      document.body,
    ).paddingRight;

    // Get the scrollbar width to prevent layout shift
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    // Apply scroll lock
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      // Restore original styles
      document.body.style.overflow = originalStyle;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [enabled]);
}
