import { Button } from '@bestaff/ui/components/button';
import { Input } from '@bestaff/ui/components/input';
import { Label } from '@bestaff/ui/components/label';
import type { Meta, StoryObj } from '@storybook/react';
import { Eye, EyeOff, Mail, Search } from 'lucide-react';
import { useState } from 'react';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled input field component for forms. Supports all native input types and states.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
      description: 'The type of input',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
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
    type: 'text',
    placeholder: 'Enter text...',
  },
};

// =============================================================================
// TYPES
// =============================================================================

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'name@example.com',
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password',
  },
};

export const Number: Story = {
  args: {
    type: 'number',
    placeholder: '0',
  },
};

export const SearchInput: Story = {
  args: {
    type: 'search',
    placeholder: 'Search...',
  },
};

// =============================================================================
// STATES
// =============================================================================

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: 'Disabled input',
    value: 'Cannot edit',
  },
};

export const WithValue: Story = {
  args: {
    defaultValue: 'Hello World',
  },
};

// =============================================================================
// WITH LABEL
// =============================================================================

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Email" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input with an associated label for accessibility.',
      },
    },
  },
};

export const WithLabelAndHint: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email-2">Email</Label>
      <Input type="email" id="email-2" placeholder="Email" />
      <p className="text-sm text-muted-foreground">
        We&apos;ll never share your email with anyone.
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input with label and helper text.',
      },
    },
  },
};

// =============================================================================
// WITH ICONS
// =============================================================================

export const WithIconLeft: Story = {
  render: () => (
    <div className="relative w-full max-w-sm">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input className="pl-9" type="search" placeholder="Search..." />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input with an icon on the left side.',
      },
    },
  },
};

export const WithIconRight: Story = {
  render: () => (
    <div className="relative w-full max-w-sm">
      <Input className="pr-9" type="email" placeholder="Email" />
      <Mail className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input with an icon on the right side.',
      },
    },
  },
};

// =============================================================================
// PASSWORD WITH TOGGLE
// =============================================================================

function PasswordWithToggle() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full max-w-sm">
      <Input
        type={showPassword ? 'text' : 'password'}
        placeholder="Enter password"
        className="pr-10"
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
      >
        {showPassword ? (
          <EyeOff className="h-4 w-4" />
        ) : (
          <Eye className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}

export const PasswordToggle: Story = {
  render: () => <PasswordWithToggle />,
  parameters: {
    docs: {
      description: {
        story: 'Password input with show/hide toggle.',
      },
    },
  },
};

// =============================================================================
// WITH BUTTON
// =============================================================================

export const WithButton: Story = {
  render: () => (
    <div className="flex w-full max-w-sm items-center space-x-2">
      <Input type="email" placeholder="Email" />
      <Button type="submit">Subscribe</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input combined with a button for inline forms.',
      },
    },
  },
};

// =============================================================================
// FILE INPUT
// =============================================================================

export const File: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="picture">Picture</Label>
      <Input id="picture" type="file" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'File input for uploading files.',
      },
    },
  },
};
