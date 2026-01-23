import { Button } from '@bestaff/ui/components/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@bestaff/ui/components/drawer';
import { Input } from '@bestaff/ui/components/input';
import { Label } from '@bestaff/ui/components/label';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A drawer component that slides in from the bottom of the screen. Great for mobile-friendly modals. Built on Vaul.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Drawer>;

// =============================================================================
// DEFAULT (BOTTOM)
// =============================================================================

export const Default: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Move Goal</DrawerTitle>
          <DrawerDescription>Set your daily activity goal.</DrawerDescription>
        </DrawerHeader>
        <div className="p-4 pb-0">
          <div className="flex items-center justify-center space-x-2">
            <Button variant="outline" size="icon">
              -
            </Button>
            <div className="flex-1 text-center">
              <div className="text-6xl font-bold tracking-tighter">350</div>
              <div className="text-[0.70rem] uppercase text-muted-foreground">
                Calories/day
              </div>
            </div>
            <Button variant="outline" size="icon">
              +
            </Button>
          </div>
        </div>
        <DrawerFooter>
          <Button>Submit</Button>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
};

// =============================================================================
// WITH FORM
// =============================================================================

export const WithForm: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button>Add Task</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>New Task</DrawerTitle>
          <DrawerDescription>
            Create a new task for your project.
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="task-title">Title</Label>
            <Input id="task-title" placeholder="Enter task title" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="task-desc">Description</Label>
            <Input id="task-desc" placeholder="Enter description" />
          </div>
        </div>
        <DrawerFooter>
          <Button>Create Task</Button>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Drawer with a form for creating new items.',
      },
    },
  },
};

// =============================================================================
// SHARE OPTIONS
// =============================================================================

export const ShareOptions: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Share</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share</DrawerTitle>
          <DrawerDescription>Share this content with others.</DrawerDescription>
        </DrawerHeader>
        <div className="p-4 grid grid-cols-4 gap-4">
          {['Copy Link', 'Email', 'Twitter', 'Facebook'].map((option) => (
            <Button
              key={option}
              variant="outline"
              className="h-20 flex-col gap-2"
            >
              <div className="h-8 w-8 rounded-full bg-muted" />
              <span className="text-xs">{option}</span>
            </Button>
          ))}
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Drawer showing share options in a grid layout.',
      },
    },
  },
};

// =============================================================================
// CONFIRMATION
// =============================================================================

export const Confirmation: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="destructive">Delete Item</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Delete Item</DrawerTitle>
          <DrawerDescription>
            Are you sure you want to delete this item? This action cannot be
            undone.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Button variant="destructive">Delete</Button>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Drawer used for confirmation dialogs.',
      },
    },
  },
};

// =============================================================================
// NESTED SCROLLABLE
// =============================================================================

export const Scrollable: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Terms of Service</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Terms of Service</DrawerTitle>
          <DrawerDescription>
            Please read our terms carefully.
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 max-h-[40vh] overflow-y-auto">
          <div className="space-y-4 text-sm text-muted-foreground">
            {[1, 2, 3, 4, 5].map((i) => (
              <p key={i}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            ))}
          </div>
        </div>
        <DrawerFooter>
          <Button>Accept</Button>
          <DrawerClose asChild>
            <Button variant="outline">Decline</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Drawer with scrollable content.',
      },
    },
  },
};
