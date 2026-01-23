import { Button } from '@bestaff/ui/components/button';
import { Input } from '@bestaff/ui/components/input';
import { Label } from '@bestaff/ui/components/label';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@bestaff/ui/components/sheet';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Sheet> = {
  title: 'Components/Sheet',
  component: Sheet,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Extends the Dialog component to display content that complements the main content of the screen. Slides in from the edge of the screen.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// =============================================================================
// DEFAULT (RIGHT)
// =============================================================================

export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" value="Pedro Duarte" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="username" className="text-right">
              Username
            </Label>
            <Input id="username" value="@peduarte" className="col-span-3" />
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button type="submit">Save changes</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

// =============================================================================
// LEFT SIDE
// =============================================================================

export const Left: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Left</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Quick access to main sections.</SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <nav className="flex flex-col space-y-2">
            <a href="#" className="text-sm hover:underline">
              Dashboard
            </a>
            <a href="#" className="text-sm hover:underline">
              Projects
            </a>
            <a href="#" className="text-sm hover:underline">
              Team
            </a>
            <a href="#" className="text-sm hover:underline">
              Settings
            </a>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Sheet opening from the left side, useful for navigation.',
      },
    },
  },
};

// =============================================================================
// TOP
// =============================================================================

export const Top: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Top</Button>
      </SheetTrigger>
      <SheetContent side="top">
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>You have 3 unread notifications.</SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <div className="space-y-2">
            <div className="rounded-md border p-3">
              <p className="text-sm font-medium">New comment on your post</p>
              <p className="text-xs text-muted-foreground">2 minutes ago</p>
            </div>
            <div className="rounded-md border p-3">
              <p className="text-sm font-medium">Your report is ready</p>
              <p className="text-xs text-muted-foreground">1 hour ago</p>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Sheet opening from the top.',
      },
    },
  },
};

// =============================================================================
// BOTTOM
// =============================================================================

export const Bottom: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Bottom</Button>
      </SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Share</SheetTitle>
          <SheetDescription>Share this content with others.</SheetDescription>
        </SheetHeader>
        <div className="flex gap-4 py-4">
          <Button variant="outline" className="flex-1">
            Copy Link
          </Button>
          <Button variant="outline" className="flex-1">
            Email
          </Button>
          <Button variant="outline" className="flex-1">
            Twitter
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Sheet opening from the bottom, similar to mobile action sheets.',
      },
    },
  },
};

// =============================================================================
// SETTINGS PANEL
// =============================================================================

export const SettingsPanel: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Settings</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>
            Manage your account settings and preferences.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Appearance</h4>
            <div className="flex items-center justify-between">
              <Label htmlFor="theme" className="text-sm text-muted-foreground">
                Dark mode
              </Label>
              <Input type="checkbox" id="theme" className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Notifications</h4>
            <div className="flex items-center justify-between">
              <Label
                htmlFor="email-notif"
                className="text-sm text-muted-foreground"
              >
                Email notifications
              </Label>
              <Input type="checkbox" id="email-notif" className="h-4 w-4" />
            </div>
            <div className="flex items-center justify-between">
              <Label
                htmlFor="push-notif"
                className="text-sm text-muted-foreground"
              >
                Push notifications
              </Label>
              <Input type="checkbox" id="push-notif" className="h-4 w-4" />
            </div>
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button>Save preferences</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Sheet used as a settings panel.',
      },
    },
  },
};
