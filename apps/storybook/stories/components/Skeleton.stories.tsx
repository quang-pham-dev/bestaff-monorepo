import { Skeleton } from '@bestaff/ui/components/skeleton';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Use to show a placeholder while content is loading. Creates a pulsing animation effect.',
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
  render: () => <Skeleton className="h-4 w-[250px]" />,
};

// =============================================================================
// CARD SKELETON
// =============================================================================

export const Card: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton placeholder for a card with avatar.',
      },
    },
  },
};

// =============================================================================
// PROFILE SKELETON
// =============================================================================

export const Profile: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      <div className="flex items-center space-x-4">
        <Skeleton className="h-16 w-16 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-3 w-[100px]" />
        </div>
      </div>
      <Skeleton className="h-24 w-full" />
      <div className="flex space-x-2">
        <Skeleton className="h-10 w-24" />
        <Skeleton className="h-10 w-24" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton for a profile card layout.',
      },
    },
  },
};

// =============================================================================
// LIST SKELETON
// =============================================================================

export const List: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center space-x-4">
          <Skeleton className="h-10 w-10 rounded" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </div>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton for a list of items.',
      },
    },
  },
};

// =============================================================================
// TABLE SKELETON
// =============================================================================

export const Table: Story = {
  render: () => (
    <div className="w-[500px] space-y-4">
      <div className="flex space-x-4 border-b pb-4">
        <Skeleton className="h-4 w-[100px]" />
        <Skeleton className="h-4 w-[150px]" />
        <Skeleton className="h-4 w-[100px]" />
        <Skeleton className="h-4 w-[80px]" />
      </div>
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex space-x-4">
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-4 w-[80px]" />
        </div>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton for a data table.',
      },
    },
  },
};

// =============================================================================
// TEXT BLOCK SKELETON
// =============================================================================

export const TextBlock: Story = {
  render: () => (
    <div className="w-[400px] space-y-3">
      <Skeleton className="h-6 w-[200px]" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton for a text content block.',
      },
    },
  },
};
