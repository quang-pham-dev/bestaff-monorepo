# Hooks Reference

Complete API documentation for all custom React hooks in `@bestaff/ui`.

## Theme & Responsive

### useTheme

Re-export of `useTheme` from `next-themes` for theme management.

```tsx
import { useTheme } from '@bestaff/ui/hooks/use-theme';

function ThemeSwitcher() {
  const { theme, setTheme, resolvedTheme, themes, systemTheme } = useTheme();

  return (
    <select value={theme} onChange={(e) => setTheme(e.target.value)}>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="system">System</option>
    </select>
  );
}
```

**Returns:**
| Property | Type | Description |
|----------|------|-------------|
| `theme` | `string \| undefined` | Current theme name |
| `setTheme` | `(theme: string) => void` | Set the theme |
| `resolvedTheme` | `string \| undefined` | Actual theme being used (resolves 'system') |
| `themes` | `string[]` | List of available themes |
| `systemTheme` | `'light' \| 'dark' \| undefined` | System preference |
| `forcedTheme` | `string \| undefined` | Forced theme if set |

---

### useIsMobile

Detect mobile devices based on viewport width.

```tsx
import { useIsMobile } from '@bestaff/ui/hooks/use-mobile';

function ResponsiveNav() {
  const isMobile = useIsMobile();

  return isMobile ? <MobileNav /> : <DesktopNav />;
}
```

**Returns:** `boolean` - `true` if viewport width < 768px

---

### useMediaQuery

Match CSS media queries programmatically.

```tsx
import { useMediaQuery } from '@bestaff/ui/hooks/use-media-query';

function Component() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const prefersReducedMotion = useMediaQuery(
    '(prefers-reduced-motion: reduce)',
  );

  return (
    <div className={isDesktop ? 'grid-cols-3' : 'grid-cols-1'}>
      {/* Content */}
    </div>
  );
}
```

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `query` | `string` | CSS media query string |

**Returns:** `boolean` - Whether the media query matches

---

### useBreakpointSm / Md / Lg / Xl / 2xl

Convenience hooks for Tailwind breakpoints.

```tsx
import {
  useBreakpoint2xl,
  useBreakpointLg,
  useBreakpointMd,
  useBreakpointSm,
  useBreakpointXl,
} from '@bestaff/ui/hooks/use-media-query';

function ResponsiveComponent() {
  const isSm = useBreakpointSm(); // >= 640px
  const isMd = useBreakpointMd(); // >= 768px
  const isLg = useBreakpointLg(); // >= 1024px
  const isXl = useBreakpointXl(); // >= 1280px
  const is2xl = useBreakpoint2xl(); // >= 1536px

  return <div>{isLg ? <DesktopLayout /> : <MobileLayout />}</div>;
}
```

---

## State Management

### useDebounce

Debounce a value with a specified delay.

```tsx
import { useDebounce } from '@bestaff/ui/hooks/use-debounce';

function SearchInput() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) {
      searchAPI(debouncedQuery);
    }
  }, [debouncedQuery]);

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

**Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `value` | `T` | - | Value to debounce |
| `delay` | `number` | `500` | Debounce delay in ms |

**Returns:** `T` - Debounced value

---

### useLocalStorage

Persist state to localStorage with SSR support and cross-tab sync.

```tsx
import { useLocalStorage } from '@bestaff/ui/hooks/use-local-storage';

function Preferences() {
  const [favorites, setFavorites] = useLocalStorage<string[]>('favorites', []);
  const [settings, setSettings] = useLocalStorage('settings', {
    notifications: true,
    language: 'en',
  });

  const addFavorite = (id: string) => {
    setFavorites((prev) => [...prev, id]);
  };

  return (
    <button onClick={() => addFavorite('item-1')}>
      Add to Favorites ({favorites.length})
    </button>
  );
}
```

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `key` | `string` | localStorage key |
| `initialValue` | `T` | Initial value if key doesn't exist |

**Returns:** `[T, Dispatch<SetStateAction<T>>]` - State and setter (like `useState`)

**Features:**

- SSR-safe (returns initial value during SSR)
- Cross-tab synchronization
- Automatic JSON serialization

---

## DOM Utilities

### useClickOutside

Detect clicks outside an element.

```tsx
import { useClickOutside } from '@bestaff/ui/hooks/use-click-outside';

function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useClickOutside<HTMLDivElement>(() => {
    setIsOpen(false);
  });

  return (
    <div ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
      {isOpen && <div className="dropdown-content">Dropdown content</div>}
    </div>
  );
}
```

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `handler` | `(event: MouseEvent \| TouchEvent) => void` | Callback when clicking outside |

**Returns:** `RefObject<T | null>` - Ref to attach to the container element

---

### useScrollLock

Lock body scroll (useful for modals).

```tsx
import { useScrollLock } from '@bestaff/ui/hooks/use-scroll-lock';

function Modal({ isOpen, children }) {
  useScrollLock(isOpen);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">{children}</div>
    </div>
  );
}
```

**Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `enabled` | `boolean` | `true` | Whether to lock scroll |

**Features:**

- Prevents layout shift by adding padding equal to scrollbar width
- Restores original styles on cleanup

---

### useIntersectionObserver

Detect when elements enter/leave the viewport.

```tsx
import { useIntersectionObserver } from '@bestaff/ui/hooks/use-intersection-observer';

function LazyImage({ src, alt }) {
  const { ref, isIntersecting, entry } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <div ref={ref}>
      {isIntersecting ? (
        <img src={src} alt={alt} />
      ) : (
        <div className="placeholder" />
      )}
    </div>
  );
}

function AnimatedSection() {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.5,
    rootMargin: '-100px',
  });

  return (
    <section
      ref={ref}
      className={cn(
        'transition-opacity duration-500',
        isIntersecting ? 'opacity-100' : 'opacity-0',
      )}
    >
      Animated content
    </section>
  );
}
```

**Options:**
| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `root` | `Element \| null` | `null` | Root element (null = viewport) |
| `rootMargin` | `string` | `"0px"` | Margin around root |
| `threshold` | `number \| number[]` | `0` | Visibility threshold(s) |
| `triggerOnce` | `boolean` | `false` | Stop observing after first intersection |
| `enabled` | `boolean` | `true` | Whether observer is active |

**Returns:**
| Property | Type | Description |
|----------|------|-------------|
| `ref` | `RefCallback<Element>` | Ref to attach to element |
| `isIntersecting` | `boolean` | Whether element is intersecting |
| `entry` | `IntersectionObserverEntry \| null` | Full entry object |

---

## Utilities

### useCopyToClipboard

Copy text to clipboard with status tracking.

```tsx
import { useCopyToClipboard } from '@bestaff/ui/hooks/use-copy-to-clipboard';

function CodeBlock({ code }) {
  const [copiedText, copy] = useCopyToClipboard();

  const handleCopy = async () => {
    const success = await copy(code);
    if (success) {
      toast.success('Copied!');
    }
  };

  return (
    <div className="relative">
      <pre>{code}</pre>
      <button onClick={handleCopy}>
        {copiedText === code ? 'Copied!' : 'Copy'}
      </button>
    </div>
  );
}
```

**Returns:** `[CopiedValue, CopyFn]`
| Return | Type | Description |
|--------|------|-------------|
| `copiedText` | `string \| null` | Last copied text (or null) |
| `copy` | `(text: string) => Promise<boolean>` | Copy function |

---

### useMounted

Detect client-side mounting (SSR safety).

```tsx
import { useMounted } from '@bestaff/ui/hooks/use-mounted';

function ClientOnlyComponent() {
  const isMounted = useMounted();

  // Prevent hydration mismatch
  if (!isMounted) {
    return <Skeleton className="h-20" />;
  }

  return <div>Window width: {window.innerWidth}px</div>;
}
```

**Returns:** `boolean` - `true` after component has mounted

---

### useKeyboardShortcut

Register keyboard shortcuts with modifier key support.

```tsx
import {
  useKeyboardShortcut,
  usePlatformModifier,
} from '@bestaff/ui/hooks/use-keyboard-shortcut';

function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const modifier = usePlatformModifier(); // 'metaKey' on Mac, 'ctrlKey' elsewhere

  // Cmd/Ctrl + K to open search
  useKeyboardShortcut({
    key: 'k',
    modifiers: [modifier],
    onKeyDown: () => setSearchOpen(true),
  });

  // Escape to close
  useKeyboardShortcut({
    key: 'Escape',
    onKeyDown: () => setSearchOpen(false),
    enabled: searchOpen,
  });

  // Cmd/Ctrl + S to save
  useKeyboardShortcut({
    key: 's',
    modifiers: [modifier],
    onKeyDown: (e) => {
      e.preventDefault();
      saveDocument();
    },
  });

  return (
    <div>
      <span>Press {modifier === 'metaKey' ? '⌘' : 'Ctrl'} + K to search</span>
      {searchOpen && <SearchDialog />}
    </div>
  );
}
```

**Options:**
| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `key` | `string` | - | Key to listen for |
| `onKeyDown` | `(e: KeyboardEvent) => void` | - | Callback when triggered |
| `modifiers` | `ModifierKey[]` | `[]` | Required modifier keys |
| `preventDefault` | `boolean` | `true` | Prevent default browser action |
| `enabled` | `boolean` | `true` | Whether shortcut is active |

**ModifierKey:** `'ctrlKey' | 'shiftKey' | 'altKey' | 'metaKey'`

---

### usePlatformModifier

Get platform-appropriate modifier key.

```tsx
import { usePlatformModifier } from '@bestaff/ui/hooks/use-keyboard-shortcut';

function KeyboardHint() {
  const modifier = usePlatformModifier();
  const symbol = modifier === 'metaKey' ? '⌘' : 'Ctrl';

  return (
    <span className="text-muted-foreground text-sm">
      {symbol} + K to search
    </span>
  );
}
```

**Returns:** `'metaKey' | 'ctrlKey'` - `metaKey` on macOS, `ctrlKey` elsewhere

---

## Import Summary

```tsx
// All hooks from barrel export
import {
  useTheme,
  useIsMobile,
  useMediaQuery,
  useBreakpointSm,
  useBreakpointMd,
  useBreakpointLg,
  useBreakpointXl,
  useBreakpoint2xl,
  useDebounce,
  useLocalStorage,
  useClickOutside,
  useScrollLock,
  useIntersectionObserver,
  useCopyToClipboard,
  useMounted,
  useKeyboardShortcut,
  usePlatformModifier,
} from "@bestaff/ui/hooks";

// Or individual imports for better tree-shaking
import { useTheme } from "@bestaff/ui/hooks/use-theme";
import { useDebounce } from "@bestaff/ui/hooks/use-debounce";
```
