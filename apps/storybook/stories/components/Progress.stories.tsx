import { Progress } from '@bestaff/ui/components/progress';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Displays an indicator showing the completion progress of a task. Built on Radix UI Progress.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100 },
      description: 'The current progress value (0-100)',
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
    value: 60,
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
};

// =============================================================================
// ANIMATED
// =============================================================================

export const Animated: Story = {
  render: () => {
    const [progress, setProgress] = React.useState(13);

    React.useEffect(() => {
      const timer = setTimeout(() => setProgress(66), 500);
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className="w-[300px]">
        <Progress value={progress} className="transition-all duration-500" />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Progress bar with animated value change.',
      },
    },
  },
};

// =============================================================================
// WITH LABEL
// =============================================================================

export const WithLabel: Story = {
  render: () => (
    <div className="w-[300px] space-y-2">
      <div className="flex justify-between text-sm">
        <span>Upload progress</span>
        <span className="text-muted-foreground">75%</span>
      </div>
      <Progress value={75} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Progress bar with label showing percentage.',
      },
    },
  },
};

// =============================================================================
// STATES
// =============================================================================

export const Empty: Story = {
  args: {
    value: 0,
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
};

export const Complete: Story = {
  args: {
    value: 100,
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
};

// =============================================================================
// INDETERMINATE (LOADING)
// =============================================================================

export const Loading: Story = {
  render: () => (
    <div className="w-[300px] space-y-2">
      <p className="text-sm text-muted-foreground">Loading...</p>
      <Progress value={undefined} className="animate-pulse" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Progress bar showing indeterminate loading state.',
      },
    },
  },
};

// =============================================================================
// MULTIPLE PROGRESS BARS
// =============================================================================

export const MultipleProgress: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Storage</span>
          <span className="text-muted-foreground">45%</span>
        </div>
        <Progress value={45} />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Bandwidth</span>
          <span className="text-muted-foreground">72%</span>
        </div>
        <Progress value={72} />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>CPU</span>
          <span className="text-muted-foreground">89%</span>
        </div>
        <Progress value={89} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Multiple progress bars showing different metrics.',
      },
    },
  },
};
