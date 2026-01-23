import { Button } from '@bestaff/ui/components/button';
import { Calendar } from '@bestaff/ui/components/calendar';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Calendar> = {
  title: 'Components/Calendar',
  component: Calendar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A date picker calendar component. Built on react-day-picker.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Calendar>;

// =============================================================================
// DEFAULT
// =============================================================================

export const Default: Story = {
  render: function CalendarDemo() {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border"
      />
    );
  },
};

// =============================================================================
// RANGE SELECTION
// =============================================================================

export const RangeSelection: Story = {
  render: function CalendarRangeDemo() {
    const [range, setRange] = React.useState<{
      from: Date | undefined;
      to: Date | undefined;
    }>({
      from: new Date(),
      to: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    return (
      <Calendar
        mode="range"
        selected={range}
        onSelect={(range) => setRange({ from: range?.from, to: range?.to })}
        numberOfMonths={2}
        className="rounded-md border"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Calendar with date range selection showing two months.',
      },
    },
  },
};

// =============================================================================
// MULTIPLE DATES
// =============================================================================

export const MultipleDates: Story = {
  render: function CalendarMultipleDemo() {
    const [dates, setDates] = React.useState<Date[] | undefined>([]);
    return (
      <div className="space-y-4">
        <Calendar
          mode="multiple"
          selected={dates}
          onSelect={setDates}
          className="rounded-md border"
        />
        <p className="text-sm text-muted-foreground text-center">
          Selected: {dates?.length || 0} dates
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Calendar allowing multiple date selection.',
      },
    },
  },
};

// =============================================================================
// WITH DISABLED DATES
// =============================================================================

export const DisabledDates: Story = {
  render: function CalendarDisabledDemo() {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        disabled={(date) =>
          date < new Date() || date.getDay() === 0 || date.getDay() === 6
        }
        className="rounded-md border"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Calendar with past dates and weekends disabled.',
      },
    },
  },
};

// =============================================================================
// DATE PICKER COMBO
// =============================================================================

export const DatePickerCombo: Story = {
  render: function DatePickerComboDemo() {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    const [open, setOpen] = React.useState(false);

    return (
      <div className="space-y-4">
        <Button variant="outline" onClick={() => setOpen(!open)}>
          {date ? date.toLocaleDateString() : 'Pick a date'}
        </Button>
        {open && (
          <Calendar
            mode="single"
            selected={date}
            onSelect={(d) => {
              setDate(d);
              setOpen(false);
            }}
            className="rounded-md border"
          />
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Calendar as a date picker with toggle.',
      },
    },
  },
};
