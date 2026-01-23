/**
 * @bestaff/ui Hooks
 *
 * A collection of reusable React hooks for common UI patterns.
 * All hooks are client-side only and marked with "use client" directive.
 */

// Theme
export { useTheme } from './use-theme';
export type { UseThemeProps } from './use-theme';

// Responsive
export { useIsMobile } from './use-mobile';
export {
  useMediaQuery,
  useBreakpointSm,
  useBreakpointMd,
  useBreakpointLg,
  useBreakpointXl,
  useBreakpoint2xl,
} from './use-media-query';

// State Management
export { useDebounce } from './use-debounce';
export { useLocalStorage } from './use-local-storage';

// DOM
export { useClickOutside } from './use-click-outside';
export { useScrollLock } from './use-scroll-lock';
export { useIntersectionObserver } from './use-intersection-observer';

// Utilities
export { useCopyToClipboard } from './use-copy-to-clipboard';
export { useMounted } from './use-mounted';
export {
  useKeyboardShortcut,
  usePlatformModifier,
} from './use-keyboard-shortcut';
