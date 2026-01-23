import { ScrollArea, ScrollBar } from '@bestaff/ui/components/scroll-area';
import { Separator } from '@bestaff/ui/components/separator';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof ScrollArea> = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Augments native scroll functionality for custom, cross-browser styling. Built on Radix UI Scroll Area.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const tags = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Radix UI',
  'Storybook',
  'Vite',
  'Turbo',
  'pnpm',
  'Node.js',
  'Prisma',
  'PostgreSQL',
  'GraphQL',
  'REST API',
  'Docker',
];

// =============================================================================
// DEFAULT (VERTICAL)
// =============================================================================

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Tags</h4>
        {tags.map((tag) => (
          <div key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

// =============================================================================
// HORIZONTAL SCROLL
// =============================================================================

export const Horizontal: Story = {
  render: () => (
    <ScrollArea className="w-96 whitespace-nowrap rounded-md border">
      <div className="flex w-max space-x-4 p-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <figure key={i} className="shrink-0">
            <div className="overflow-hidden rounded-md">
              <div className="h-32 w-48 bg-muted" />
            </div>
            <figcaption className="pt-2 text-xs text-muted-foreground">
              Photo {i}
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Horizontal scroll area for galleries or carousels.',
      },
    },
  },
};

// =============================================================================
// LONG CONTENT
// =============================================================================

export const LongContent: Story = {
  render: () => (
    <ScrollArea className="h-[300px] w-[350px] rounded-md border p-4">
      <h4 className="mb-4 text-sm font-medium">Terms of Service</h4>
      <div className="space-y-4 text-sm text-muted-foreground">
        {Array.from({ length: 10 }, (_, i) => (
          <p key={i}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        ))}
      </div>
    </ScrollArea>
  ),
  parameters: {
    docs: {
      description: {
        story: 'ScrollArea for long text content.',
      },
    },
  },
};

// =============================================================================
// WITH CODE BLOCK
// =============================================================================

export const CodeBlock: Story = {
  render: () => (
    <ScrollArea className="h-[200px] w-[400px] rounded-md border bg-slate-950 p-4">
      <pre className="text-sm text-slate-50">
        <code>{`import { ScrollArea } from '@bestaff/ui';

export function Example() {
  return (
    <ScrollArea className="h-72 w-48">
      <div className="p-4">
        {items.map((item) => (
          <div key={item.id}>
            {item.name}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

// Additional code to demonstrate scroll
const items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
  { id: 3, name: 'Item 3' },
  { id: 4, name: 'Item 4' },
];`}</code>
      </pre>
    </ScrollArea>
  ),
  parameters: {
    docs: {
      description: {
        story: 'ScrollArea for code blocks.',
      },
    },
  },
};

// =============================================================================
// CHAT MESSAGES
// =============================================================================

export const ChatMessages: Story = {
  render: () => (
    <ScrollArea className="h-[300px] w-[350px] rounded-md border">
      <div className="space-y-4 p-4">
        {Array.from({ length: 15 }, (_, i) => (
          <div
            key={i}
            className={`flex ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[70%] rounded-lg px-3 py-2 text-sm ${
                i % 2 === 0 ? 'bg-muted' : 'bg-primary text-primary-foreground'
              }`}
            >
              Message {i + 1}: This is a sample chat message.
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
  parameters: {
    docs: {
      description: {
        story: 'ScrollArea for a chat message list.',
      },
    },
  },
};
