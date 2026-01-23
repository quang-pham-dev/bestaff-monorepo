import { Button } from '@bestaff/ui/components/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@bestaff/ui/components/collapsible';
import type { Meta, StoryObj } from '@storybook/react';
import { ChevronsUpDown } from 'lucide-react';
import * as React from 'react';

const meta: Meta<typeof Collapsible> = {
  title: 'Components/Collapsible',
  component: Collapsible,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'An interactive component which expands/collapses a panel. Built on Radix UI Collapsible.',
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
  render: function CollapsibleDemo() {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="w-[350px] space-y-2"
      >
        <div className="flex items-center justify-between space-x-4 px-4">
          <h4 className="text-sm font-semibold">
            @peduarte starred 3 repositories
          </h4>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm">
              <ChevronsUpDown className="h-4 w-4" />
              <span className="sr-only">Toggle</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">
          @radix-ui/primitives
        </div>
        <CollapsibleContent className="space-y-2">
          <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">
            @radix-ui/colors
          </div>
          <div className="rounded-md border px-4 py-2 font-mono text-sm shadow-sm">
            @stitches/react
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  },
};

// =============================================================================
// DEFAULT OPEN
// =============================================================================

export const DefaultOpen: Story = {
  render: () => (
    <Collapsible defaultOpen className="w-[350px] space-y-2">
      <div className="flex items-center justify-between space-x-4 px-4">
        <h4 className="text-sm font-semibold">Settings</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            <ChevronsUpDown className="h-4 w-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border px-4 py-3">
          <p className="text-sm font-medium">Notifications</p>
          <p className="text-sm text-muted-foreground">
            Manage your notification preferences.
          </p>
        </div>
        <div className="rounded-md border px-4 py-3">
          <p className="text-sm font-medium">Privacy</p>
          <p className="text-sm text-muted-foreground">
            Control your privacy settings.
          </p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Collapsible that starts in the open state.',
      },
    },
  },
};

// =============================================================================
// FAQ STYLE
// =============================================================================

export const FAQStyle: Story = {
  render: function FAQDemo() {
    const [openItem, setOpenItem] = React.useState<string | null>(null);

    const faqs = [
      {
        id: 'q1',
        q: 'What is your refund policy?',
        a: 'We offer a 30-day money-back guarantee.',
      },
      {
        id: 'q2',
        q: 'How do I contact support?',
        a: 'Email us at support@example.com',
      },
      {
        id: 'q3',
        q: 'Do you offer enterprise plans?',
        a: 'Yes, contact our sales team for custom pricing.',
      },
    ];

    return (
      <div className="w-[400px] space-y-2">
        {faqs.map((faq) => (
          <Collapsible
            key={faq.id}
            open={openItem === faq.id}
            onOpenChange={(open) => setOpenItem(open ? faq.id : null)}
          >
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                className="w-full justify-between px-4 py-3 h-auto"
              >
                <span className="text-left font-medium">{faq.q}</span>
                <ChevronsUpDown className="h-4 w-4 shrink-0" />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="px-4 pb-4 text-sm text-muted-foreground">
                {faq.a}
              </div>
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Multiple collapsibles used as an FAQ section.',
      },
    },
  },
};
