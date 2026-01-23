import { Checkbox } from '@bestaff/ui/components/checkbox';
import { Input } from '@bestaff/ui/components/input';
import { Label } from '@bestaff/ui/components/label';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Renders an accessible label associated with controls. Built on Radix UI Label.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// =============================================================================
// DEFAULT
// =============================================================================

export const Default: Story = {
  render: () => <Label>Email address</Label>,
};

// =============================================================================
// WITH INPUT
// =============================================================================

export const WithInput: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Email" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Label associated with an input field using htmlFor.',
      },
    },
  },
};

// =============================================================================
// WITH CHECKBOX
// =============================================================================

export const WithCheckbox: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Label used with a checkbox.',
      },
    },
  },
};

// =============================================================================
// DISABLED STATE
// =============================================================================

export const Disabled: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="disabled" className="peer-disabled:opacity-50">
        Disabled input
      </Label>
      <Input type="text" id="disabled" disabled placeholder="Disabled" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Label styling when associated input is disabled.',
      },
    },
  },
};

// =============================================================================
// REQUIRED FIELD
// =============================================================================

export const Required: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="required">
        Username <span className="text-destructive">*</span>
      </Label>
      <Input type="text" id="required" placeholder="Enter username" required />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Label indicating a required field.',
      },
    },
  },
};
