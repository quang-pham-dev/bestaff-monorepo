import { Button } from '@bestaff/ui/components/button';
import { Label } from '@bestaff/ui/components/label';
import { Textarea } from '@bestaff/ui/components/textarea';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A multi-line text input field with auto-sizing capabilities.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the textarea is disabled',
    },
    rows: {
      control: 'number',
      description: 'Number of visible text lines',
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
    placeholder: 'Type your message here.',
  },
  decorators: [
    (Story) => (
      <div className="w-[350px]">
        <Story />
      </div>
    ),
  ],
};

// =============================================================================
// WITH LABEL
// =============================================================================

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-[350px] gap-1.5">
      <Label htmlFor="message">Your message</Label>
      <Textarea placeholder="Type your message here." id="message" />
    </div>
  ),
};

// =============================================================================
// WITH TEXT
// =============================================================================

export const WithText: Story = {
  render: () => (
    <div className="grid w-[350px] gap-1.5">
      <Label htmlFor="bio">Bio</Label>
      <Textarea placeholder="Tell us a little bit about yourself" id="bio" />
      <p className="text-sm text-muted-foreground">
        Your bio will be displayed on your profile.
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Textarea with helper text below.',
      },
    },
  },
};

// =============================================================================
// DISABLED
// =============================================================================

export const Disabled: Story = {
  args: {
    placeholder: 'This textarea is disabled.',
    disabled: true,
  },
  decorators: [
    (Story) => (
      <div className="w-[350px]">
        <Story />
      </div>
    ),
  ],
};

// =============================================================================
// WITH FORM
// =============================================================================

export const WithForm: Story = {
  render: () => (
    <div className="grid w-[400px] gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="feedback">Feedback</Label>
        <Textarea
          placeholder="Share your thoughts..."
          id="feedback"
          className="min-h-[120px]"
        />
      </div>
      <Button type="submit">Submit Feedback</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Textarea within a form context.',
      },
    },
  },
};

// =============================================================================
// ERROR STATE
// =============================================================================

export const Error: Story = {
  render: () => (
    <div className="grid w-[350px] gap-1.5">
      <Label htmlFor="error-textarea">Description</Label>
      <Textarea
        placeholder="Enter description..."
        id="error-textarea"
        aria-invalid="true"
        className="border-destructive"
      />
      <p className="text-sm text-destructive">Description is required.</p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Textarea showing an error state.',
      },
    },
  },
};
