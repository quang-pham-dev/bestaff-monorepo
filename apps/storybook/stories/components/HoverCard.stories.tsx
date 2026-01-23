import { Button } from '@bestaff/ui/components/button';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@bestaff/ui/components/hover-card';
import type { Meta, StoryObj } from '@storybook/react';
import { CalendarDays } from 'lucide-react';

const meta: Meta<typeof HoverCard> = {
  title: 'Components/HoverCard',
  component: HoverCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'For sighted users to preview content available behind a link. Built on Radix UI Hover Card.',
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
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@nextjs</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex justify-between space-x-4">
          <div className="h-10 w-10 rounded-full bg-muted" />
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@nextjs</h4>
            <p className="text-sm">
              The React Framework – created and maintained by @vercel.
            </p>
            <div className="flex items-center pt-2">
              <CalendarDays className="mr-2 h-4 w-4 opacity-70" />
              <span className="text-xs text-muted-foreground">
                Joined December 2021
              </span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
};

// =============================================================================
// USER PROFILE PREVIEW
// =============================================================================

export const UserProfile: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a
          href="#"
          className="text-sm font-medium underline underline-offset-4"
        >
          John Doe
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex space-x-4">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500" />
          <div className="space-y-1 flex-1">
            <h4 className="text-sm font-semibold">John Doe</h4>
            <p className="text-sm text-muted-foreground">
              Senior Software Engineer at Acme Inc.
            </p>
            <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
              <span>
                <strong className="text-foreground">1.2k</strong> followers
              </span>
              <span>
                <strong className="text-foreground">340</strong> following
              </span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Hover card showing a user profile preview.',
      },
    },
  },
};

// =============================================================================
// PRODUCT PREVIEW
// =============================================================================

export const ProductPreview: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link" className="p-0 h-auto">
          Premium Plan
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="space-y-3">
          <div>
            <h4 className="text-sm font-semibold">Premium Plan</h4>
            <p className="text-2xl font-bold">$29/mo</p>
          </div>
          <ul className="text-sm space-y-1 text-muted-foreground">
            <li>• Unlimited projects</li>
            <li>• Priority support</li>
            <li>• Advanced analytics</li>
            <li>• Custom integrations</li>
          </ul>
          <Button size="sm" className="w-full">
            Upgrade Now
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Hover card showing a product/pricing preview.',
      },
    },
  },
};

// =============================================================================
// LINK PREVIEW
// =============================================================================

export const LinkPreview: Story = {
  render: () => (
    <p className="text-sm">
      Check out{' '}
      <HoverCard>
        <HoverCardTrigger asChild>
          <a
            href="https://github.com"
            className="font-medium underline underline-offset-4"
          >
            GitHub
          </a>
        </HoverCardTrigger>
        <HoverCardContent className="w-64">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">GitHub</h4>
            <p className="text-xs text-muted-foreground">
              GitHub is where over 100 million developers shape the future of
              software.
            </p>
            <p className="text-xs text-muted-foreground">github.com</p>
          </div>
        </HoverCardContent>
      </HoverCard>{' '}
      for open source projects.
    </p>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Hover card as a link preview within text.',
      },
    },
  },
};
