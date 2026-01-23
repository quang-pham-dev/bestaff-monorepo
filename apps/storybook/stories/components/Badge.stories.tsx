import { Badge } from '@bestaff/ui/components/badge';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Displays a badge or a component that looks like a badge. Use for status indicators, tags, or counts.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline'],
      description: 'The visual style variant of the badge',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// =============================================================================
// DEFAULT
// =============================================================================

export const Default: Story = {
  args: {
    children: 'Badge',
    variant: 'default',
  },
};

// =============================================================================
// VARIANTS
// =============================================================================

export const Secondary: Story = {
  args: {
    children: 'Secondary',
    variant: 'secondary',
  },
};

export const Destructive: Story = {
  args: {
    children: 'Destructive',
    variant: 'destructive',
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline',
    variant: 'outline',
  },
};

// =============================================================================
// ALL VARIANTS
// =============================================================================

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

// =============================================================================
// USE CASES
// =============================================================================

export const StatusIndicators: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Active</Badge>
      <Badge variant="secondary">Pending</Badge>
      <Badge variant="destructive">Expired</Badge>
      <Badge variant="outline">Draft</Badge>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Badges used as status indicators.',
      },
    },
  },
};

export const Tags: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">React</Badge>
      <Badge variant="secondary">TypeScript</Badge>
      <Badge variant="secondary">Tailwind</Badge>
      <Badge variant="secondary">Next.js</Badge>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Badges used as tags.',
      },
    },
  },
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">
        <span className="mr-1">✓</span>
        Verified
      </Badge>
      <Badge variant="destructive">
        <span className="mr-1">!</span>
        Error
      </Badge>
      <Badge variant="secondary">
        <span className="mr-1">⏳</span>
        Processing
      </Badge>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Badges with icons for additional context.',
      },
    },
  },
};

export const Notification: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <span>Messages</span>
      <Badge variant="destructive">99+</Badge>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Badge used as a notification counter.',
      },
    },
  },
};
