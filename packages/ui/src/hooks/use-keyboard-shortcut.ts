'use client';

import { useEffect, useState } from 'react';

type ModifierKey = 'ctrlKey' | 'shiftKey' | 'altKey' | 'metaKey';

interface KeyboardShortcutOptions {
  /**
   * The key to listen for (e.g., 'k', 'Escape', 'Enter')
   */
  key: string;
  /**
   * Callback to trigger when the shortcut is pressed
   */
  onKeyDown: (event: KeyboardEvent) => void;
  /**
   * Modifier keys required (default: none)
   */
  modifiers?: ModifierKey[];
  /**
   * Whether to prevent the default browser action (default: true)
   */
  preventDefault?: boolean;
  /**
   * Whether the shortcut is enabled (default: true)
   */
  enabled?: boolean;
}

/**
 * A hook for registering keyboard shortcuts.
 * Supports modifier keys and can be conditionally enabled/disabled.
 *
 * @example
 * ```tsx
 * // Cmd/Ctrl + K to open search
 * useKeyboardShortcut({
 *   key: 'k',
 *   modifiers: ['metaKey'], // Use 'ctrlKey' for Windows
 *   onKeyDown: () => setSearchOpen(true),
 * });
 *
 * // Escape to close modal
 * useKeyboardShortcut({
 *   key: 'Escape',
 *   onKeyDown: () => setModalOpen(false),
 *   enabled: isModalOpen,
 * });
 * ```
 */
export function useKeyboardShortcut({
  key,
  onKeyDown,
  modifiers = [],
  preventDefault = true,
  enabled = true,
}: KeyboardShortcutOptions): void {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Check if all modifier keys are pressed
      const allModifiersPressed = modifiers.every(
        (modifier) => event[modifier],
      );

      // Check if the key matches (case-insensitive)
      const keyMatches = event.key.toLowerCase() === key.toLowerCase();

      if (allModifiersPressed && keyMatches) {
        if (preventDefault) {
          event.preventDefault();
        }
        onKeyDown(event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [key, onKeyDown, modifiers, preventDefault, enabled]);
}

/**
 * Creates a platform-aware modifier key check.
 * Uses Cmd on macOS and Ctrl on other platforms.
 */
export function usePlatformModifier(): ModifierKey {
  const [modifier, setModifier] = useState<ModifierKey>('ctrlKey');

  useEffect(() => {
    // Check if running on macOS
    const isMac =
      typeof navigator !== 'undefined' &&
      navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    setModifier(isMac ? 'metaKey' : 'ctrlKey');
  }, []);

  return modifier;
}
