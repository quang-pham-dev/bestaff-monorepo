import { Label } from '@bestaff/ui/components/label';
import { Slider } from '@bestaff/ui/components/slider';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'An input where the user selects a value from within a given range. Built on Radix UI Slider.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    defaultValue: {
      control: 'object',
      description: 'The default value of the slider',
    },
    max: {
      control: 'number',
      description: 'Maximum value',
    },
    min: {
      control: 'number',
      description: 'Minimum value',
    },
    step: {
      control: 'number',
      description: 'Step increment',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the slider is disabled',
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
    defaultValue: [50],
    max: 100,
    step: 1,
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
// WITH LABEL
// =============================================================================

export const WithLabel: Story = {
  render: () => {
    const [value, setValue] = React.useState([33]);
    return (
      <div className="grid w-[300px] gap-4">
        <div className="flex justify-between">
          <Label>Volume</Label>
          <span className="text-sm text-muted-foreground">{value[0]}%</span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={100}
          step={1}
          aria-label="Volume"
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Slider with a label and current value display.',
      },
    },
  },
};

// =============================================================================
// RANGE SLIDER
// =============================================================================

export const RangeSlider: Story = {
  render: () => {
    const [value, setValue] = React.useState([25, 75]);
    return (
      <div className="grid w-[300px] gap-4">
        <div className="flex justify-between">
          <Label>Price Range</Label>
          <span className="text-sm text-muted-foreground">
            ${value[0]} - ${value[1]}
          </span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={100}
          step={1}
          aria-label="Price range"
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Slider with two thumbs for selecting a range.',
      },
    },
  },
};

// =============================================================================
// DISABLED
// =============================================================================

export const Disabled: Story = {
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
    disabled: true,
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
// CUSTOM STEP
// =============================================================================

export const CustomStep: Story = {
  render: () => {
    const [value, setValue] = React.useState([50]);
    return (
      <div className="grid w-[300px] gap-4">
        <div className="flex justify-between">
          <Label>Temperature</Label>
          <span className="text-sm text-muted-foreground">{value[0]}°C</span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          min={16}
          max={30}
          step={0.5}
          aria-label="Temperature"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>16°C</span>
          <span>30°C</span>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Slider with custom min, max, and step values.',
      },
    },
  },
};
