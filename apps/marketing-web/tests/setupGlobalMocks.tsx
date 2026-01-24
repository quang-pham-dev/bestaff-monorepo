import { vi } from 'vitest';

// Mock next/font/local
vi.mock('next/font/local', () => ({
  default: () => ({
    variable: 'variable-font',
    style: { fontFamily: 'family-font' },
  }),
}));

// Mock next/image
vi.mock('next/image', () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} />;
  },
}));
