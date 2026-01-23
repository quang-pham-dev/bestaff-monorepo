import { Button } from '@bestaff/ui/components/button';
import type { Meta, StoryObj } from '@storybook/react';
import { ChevronRight, Loader2, Mail } from 'lucide-react';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Displays a button or a component that looks like a button. Built on Radix UI Slot for flexible composition.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'destructive',
        'outline',
        'secondary',
        'ghost',
        'link',
      ],
      description: 'The visual style variant of the button',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
      description: 'The size of the button',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled',
    },
    asChild: {
      control: 'boolean',
      description: 'Render as child element using Radix Slot pattern',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// =============================================================================
// DEFAULT STORY
// =============================================================================

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'default',
    size: 'default',
  },
};

// =============================================================================
// VARIANTS
// =============================================================================

export const Destructive: Story = {
  args: {
    children: 'Delete',
    variant: 'destructive',
  },
  parameters: {
    docs: {
      description: {
        story: 'Use for destructive actions like delete or remove.',
      },
    },
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline',
    variant: 'outline',
  },
  parameters: {
    docs: {
      description: {
        story: 'A button with a border and transparent background.',
      },
    },
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secondary',
    variant: 'secondary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Use for secondary actions that are less prominent.',
      },
    },
  },
};

export const Ghost: Story = {
  args: {
    children: 'Ghost',
    variant: 'ghost',
  },
  parameters: {
    docs: {
      description: {
        story: 'A button with no background, only shows on hover.',
      },
    },
  },
};

export const Link: Story = {
  args: {
    children: 'Link',
    variant: 'link',
  },
  parameters: {
    docs: {
      description: {
        story: 'Renders as a link-styled button.',
      },
    },
  },
};

// =============================================================================
// SIZES
// =============================================================================

export const Small: Story = {
  args: {
    children: 'Small',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    children: 'Large',
    size: 'lg',
  },
};

export const IconSize: Story = {
  args: {
    children: <Mail className="h-4 w-4" />,
    size: 'icon',
    'aria-label': 'Send email',
  },
  parameters: {
    docs: {
      description: {
        story: 'Square button for icon-only usage. Always include aria-label.',
      },
    },
  },
};

// =============================================================================
// STATES
// =============================================================================

export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
  },
};

export const Loading: Story = {
  render: () => (
    <Button disabled>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Please wait
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Show loading state with a spinner icon.',
      },
    },
  },
};

// =============================================================================
// COMPOSITIONS
// =============================================================================

export const WithIcon: Story = {
  render: () => (
    <Button>
      <Mail className="mr-2 h-4 w-4" />
      Login with Email
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Button with an icon on the left side.',
      },
    },
  },
};

export const WithIconRight: Story = {
  render: () => (
    <Button>
      Next Step
      <ChevronRight className="ml-2 h-4 w-4" />
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Button with an icon on the right side.',
      },
    },
  },
};

export const AsLink: Story = {
  render: () => (
    <Button asChild>
      <a href="https://bestaffai.com" target="_blank" rel="noopener noreferrer">
        Visit Website
      </a>
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Use asChild to render as a link while keeping button styles.',
      },
    },
  },
};

// =============================================================================
// ALL VARIANTS SHOWCASE
// =============================================================================

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All button variants displayed together for comparison.',
      },
    },
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon">
        <Mail className="h-4 w-4" />
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All button sizes displayed together for comparison.',
      },
    },
  },
};
