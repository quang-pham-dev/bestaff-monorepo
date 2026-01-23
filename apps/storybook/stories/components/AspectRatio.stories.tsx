import { AspectRatio } from '@bestaff/ui/components/aspect-ratio';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof AspectRatio> = {
  title: 'Components/AspectRatio',
  component: AspectRatio,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Displays content within a desired ratio. Built on Radix UI Aspect Ratio.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    ratio: {
      control: 'number',
      description: 'The aspect ratio (width / height)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// =============================================================================
// DEFAULT (16:9)
// =============================================================================

export const Default: Story = {
  render: () => (
    <div className="w-[450px]">
      <AspectRatio
        ratio={16 / 9}
        className="bg-muted rounded-md overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
          alt="Photo by Drew Beamer"
          className="h-full w-full object-cover"
        />
      </AspectRatio>
    </div>
  ),
};

// =============================================================================
// SQUARE (1:1)
// =============================================================================

export const Square: Story = {
  render: () => (
    <div className="w-[300px]">
      <AspectRatio ratio={1} className="bg-muted rounded-md overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1535025183041-0991a977e25b?w=300&dpr=2&q=80"
          alt="Landscape"
          className="h-full w-full object-cover"
        />
      </AspectRatio>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Square aspect ratio (1:1), common for profile pictures.',
      },
    },
  },
};

// =============================================================================
// PORTRAIT (4:5)
// =============================================================================

export const Portrait: Story = {
  render: () => (
    <div className="w-[250px]">
      <AspectRatio
        ratio={4 / 5}
        className="bg-muted rounded-md overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&dpr=2&q=80"
          alt="Portrait"
          className="h-full w-full object-cover"
        />
      </AspectRatio>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Portrait aspect ratio (4:5), common for social media posts.',
      },
    },
  },
};

// =============================================================================
// CINEMATIC (21:9)
// =============================================================================

export const Cinematic: Story = {
  render: () => (
    <div className="w-[500px]">
      <AspectRatio
        ratio={21 / 9}
        className="bg-muted rounded-md overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1518173946687-a4c036bc0f77?w=800&dpr=2&q=80"
          alt="Cinematic"
          className="h-full w-full object-cover"
        />
      </AspectRatio>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Cinematic ultra-wide aspect ratio (21:9).',
      },
    },
  },
};

// =============================================================================
// WITH VIDEO PLACEHOLDER
// =============================================================================

export const VideoPlaceholder: Story = {
  render: () => (
    <div className="w-[450px]">
      <AspectRatio ratio={16 / 9} className="bg-muted rounded-md">
        <div className="flex h-full w-full items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6 text-primary"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground">Click to play video</p>
          </div>
        </div>
      </AspectRatio>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'AspectRatio as a video placeholder.',
      },
    },
  },
};

// =============================================================================
// MULTIPLE RATIOS
// =============================================================================

export const MultipleRatios: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4 w-[600px]">
      <div>
        <p className="text-xs text-muted-foreground mb-2 text-center">16:9</p>
        <AspectRatio ratio={16 / 9} className="bg-muted rounded-md" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground mb-2 text-center">4:3</p>
        <AspectRatio ratio={4 / 3} className="bg-muted rounded-md" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground mb-2 text-center">1:1</p>
        <AspectRatio ratio={1} className="bg-muted rounded-md" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of different aspect ratios.',
      },
    },
  },
};
