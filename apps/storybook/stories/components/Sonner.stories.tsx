import { Button } from '@bestaff/ui/components/button';
import { Toaster } from '@bestaff/ui/components/sonner';
import type { Meta, StoryObj } from '@storybook/react';
import { toast } from 'sonner';

const meta: Meta<typeof Toaster> = {
  title: 'Components/Sonner',
  component: Toaster,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'An opinionated toast component for React. Built on Sonner.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Toaster>;

// =============================================================================
// DEFAULT
// =============================================================================

export const Default: Story = {
  render: () => (
    <Button variant="outline" onClick={() => toast('Event has been created')}>
      Show Toast
    </Button>
  ),
};

// =============================================================================
// WITH DESCRIPTION
// =============================================================================

export const WithDescription: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast('Event Created', {
          description: 'Your event has been scheduled for tomorrow at 3pm.',
        })
      }
    >
      Show with Description
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast with a title and description.',
      },
    },
  },
};

// =============================================================================
// SUCCESS
// =============================================================================

export const Success: Story = {
  render: () => (
    <Button onClick={() => toast.success('Successfully saved!')}>
      Show Success
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Success toast variant.',
      },
    },
  },
};

// =============================================================================
// ERROR
// =============================================================================

export const Error: Story = {
  render: () => (
    <Button
      variant="destructive"
      onClick={() => toast.error('Something went wrong!')}
    >
      Show Error
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Error toast variant.',
      },
    },
  },
};

// =============================================================================
// WITH ACTION
// =============================================================================

export const WithAction: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast('File deleted', {
          description: 'The file has been moved to trash.',
          action: {
            label: 'Undo',
            onClick: () => console.log('Undo clicked'),
          },
        })
      }
    >
      Show with Action
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast with an action button.',
      },
    },
  },
};

// =============================================================================
// PROMISE
// =============================================================================

export const PromiseToast: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => {
        const myPromise = new Promise<void>((resolve) =>
          setTimeout(resolve, 2000),
        );

        toast.promise(myPromise, {
          loading: 'Loading...',
          success: 'Data loaded successfully!',
          error: 'Failed to load data',
        });
      }}
    >
      Show Promise Toast
    </Button>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Toast that shows loading, success, and error states for a promise.',
      },
    },
  },
};

// =============================================================================
// ALL TYPES
// =============================================================================

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast('Default toast')}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success('Success!')}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error('Error!')}>
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.warning('Warning!')}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.info('Info')}>
        Info
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All toast type variants.',
      },
    },
  },
};
