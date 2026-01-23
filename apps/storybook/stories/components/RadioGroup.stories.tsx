import { Label } from '@bestaff/ui/components/label';
import { RadioGroup, RadioGroupItem } from '@bestaff/ui/components/radio-group';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A set of checkable buttons where no more than one can be checked at a time. Built on Radix UI Radio Group.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    defaultValue: {
      control: 'text',
      description: 'The default selected value',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the radio group is disabled',
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'The orientation of the radio group',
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
    <RadioGroup defaultValue="comfortable">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">Default</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">Comfortable</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">Compact</Label>
      </div>
    </RadioGroup>
  ),
};

// =============================================================================
// HORIZONTAL
// =============================================================================

export const Horizontal: Story = {
  render: () => (
    <RadioGroup defaultValue="card" className="flex gap-4">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="card" id="card" />
        <Label htmlFor="card">Card</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="paypal" id="paypal" />
        <Label htmlFor="paypal">PayPal</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="apple" id="apple" />
        <Label htmlFor="apple">Apple Pay</Label>
      </div>
    </RadioGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Radio group displayed horizontally.',
      },
    },
  },
};

// =============================================================================
// DISABLED
// =============================================================================

export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="option-one" disabled>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-one" id="d1" />
        <Label htmlFor="d1">Option One</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-two" id="d2" />
        <Label htmlFor="d2">Option Two</Label>
      </div>
    </RadioGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Disabled radio group.',
      },
    },
  },
};

// =============================================================================
// WITH DESCRIPTIONS
// =============================================================================

export const WithDescriptions: Story = {
  render: () => (
    <RadioGroup defaultValue="startup" className="gap-4">
      <div className="flex items-start space-x-3">
        <RadioGroupItem value="startup" id="startup" className="mt-1" />
        <div className="grid gap-1">
          <Label htmlFor="startup" className="font-medium">
            Startup
          </Label>
          <p className="text-sm text-muted-foreground">
            Perfect for small teams and startups.
          </p>
        </div>
      </div>
      <div className="flex items-start space-x-3">
        <RadioGroupItem value="business" id="business" className="mt-1" />
        <div className="grid gap-1">
          <Label htmlFor="business" className="font-medium">
            Business
          </Label>
          <p className="text-sm text-muted-foreground">
            For growing businesses with advanced needs.
          </p>
        </div>
      </div>
      <div className="flex items-start space-x-3">
        <RadioGroupItem value="enterprise" id="enterprise" className="mt-1" />
        <div className="grid gap-1">
          <Label htmlFor="enterprise" className="font-medium">
            Enterprise
          </Label>
          <p className="text-sm text-muted-foreground">
            Unlimited resources for large organizations.
          </p>
        </div>
      </div>
    </RadioGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Radio options with descriptions for more context.',
      },
    },
  },
};

// =============================================================================
// CARD STYLE
// =============================================================================

export const CardStyle: Story = {
  render: () => (
    <RadioGroup defaultValue="card" className="grid gap-4">
      <div>
        <RadioGroupItem
          value="card"
          id="card-option"
          className="peer sr-only"
        />
        <Label
          htmlFor="card-option"
          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
        >
          <span className="text-sm font-medium">Credit Card</span>
          <span className="text-xs text-muted-foreground">
            Pay with Visa or Mastercard
          </span>
        </Label>
      </div>
      <div>
        <RadioGroupItem
          value="paypal"
          id="paypal-option"
          className="peer sr-only"
        />
        <Label
          htmlFor="paypal-option"
          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
        >
          <span className="text-sm font-medium">PayPal</span>
          <span className="text-xs text-muted-foreground">
            Pay with your PayPal account
          </span>
        </Label>
      </div>
    </RadioGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Radio group styled as selectable cards.',
      },
    },
  },
};
