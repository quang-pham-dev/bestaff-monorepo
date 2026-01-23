import { Separator } from '@bestaff/ui/components/separator';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Separator> = {
  title: 'Components/Separator',
  component: Separator,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Visually or semantically separates content. Built on Radix UI Separator.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'The orientation of the separator',
    },
    decorative: {
      control: 'boolean',
      description: 'Whether the separator is purely decorative',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// =============================================================================
// DEFAULT (HORIZONTAL)
// =============================================================================

export const Default: Story = {
  render: () => (
    <div className="w-[400px]">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
        <p className="text-sm text-muted-foreground">
          An open-source UI component library.
        </p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>Blog</div>
        <Separator orientation="vertical" />
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
  ),
};

// =============================================================================
// HORIZONTAL
// =============================================================================

export const Horizontal: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      <p className="text-sm">Section 1 content goes here.</p>
      <Separator />
      <p className="text-sm">Section 2 content goes here.</p>
      <Separator />
      <p className="text-sm">Section 3 content goes here.</p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Horizontal separators between content sections.',
      },
    },
  },
};

// =============================================================================
// VERTICAL
// =============================================================================

export const Vertical: Story = {
  render: () => (
    <div className="flex h-5 items-center space-x-4 text-sm">
      <span>Home</span>
      <Separator orientation="vertical" />
      <span>Products</span>
      <Separator orientation="vertical" />
      <span>About</span>
      <Separator orientation="vertical" />
      <span>Contact</span>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Vertical separators in a horizontal layout.',
      },
    },
  },
};

// =============================================================================
// IN LIST
// =============================================================================

export const InList: Story = {
  render: () => (
    <div className="w-[300px] rounded-md border">
      <div className="p-4">
        <h3 className="font-medium">Settings</h3>
      </div>
      <Separator />
      <div className="p-4">
        <p className="text-sm text-muted-foreground">Profile</p>
      </div>
      <Separator />
      <div className="p-4">
        <p className="text-sm text-muted-foreground">Notifications</p>
      </div>
      <Separator />
      <div className="p-4">
        <p className="text-sm text-muted-foreground">Security</p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Separator used to divide list items.',
      },
    },
  },
};
