import { Toggle } from '@bestaff/ui/components/toggle';
import type { Meta, StoryObj } from '@storybook/react';
import { Bold, Italic, Underline } from 'lucide-react';

const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A two-state button that can be either on or off. Built on Radix UI Toggle.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline'],
      description: 'The visual style variant',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'The size of the toggle',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the toggle is disabled',
    },
    pressed: {
      control: 'boolean',
      description: 'The controlled pressed state',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// =============================================================================
// DEFAULT
// =============================================================================

export const Default: Story = {
  render: () => (
    <Toggle aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};

// =============================================================================
// VARIANTS
// =============================================================================

export const Outline: Story = {
  render: () => (
    <Toggle variant="outline" aria-label="Toggle italic">
      <Italic className="h-4 w-4" />
    </Toggle>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toggle with outline variant.',
      },
    },
  },
};

// =============================================================================
// SIZES
// =============================================================================

export const Small: Story = {
  render: () => (
    <Toggle size="sm" aria-label="Toggle underline">
      <Underline className="h-4 w-4" />
    </Toggle>
  ),
};

export const Large: Story = {
  render: () => (
    <Toggle size="lg" aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};

// =============================================================================
// WITH TEXT
// =============================================================================

export const WithText: Story = {
  render: () => (
    <Toggle aria-label="Toggle bold">
      <Bold className="mr-2 h-4 w-4" />
      Bold
    </Toggle>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toggle with both icon and text.',
      },
    },
  },
};

// =============================================================================
// DISABLED
// =============================================================================

export const Disabled: Story = {
  render: () => (
    <Toggle disabled aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};

// =============================================================================
// PRESSED STATE
// =============================================================================

export const Pressed: Story = {
  render: () => (
    <Toggle pressed aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toggle in pressed/active state.',
      },
    },
  },
};

// =============================================================================
// ALL VARIANTS
// =============================================================================

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Toggle aria-label="Toggle bold">
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle italic">
        <Italic className="h-4 w-4" />
      </Toggle>
      <Toggle pressed aria-label="Toggle underline">
        <Underline className="h-4 w-4" />
      </Toggle>
      <Toggle disabled aria-label="Toggle disabled">
        <Bold className="h-4 w-4" />
      </Toggle>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All toggle variants displayed together.',
      },
    },
  },
};
