// Import the global styles from @bestaff/ui
import '@bestaff/ui/styles/globals.css';
import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview, ReactRenderer } from '@storybook/react';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      toc: {
        title: 'On this page',
        headingSelector: 'h2, h3',
      },
    },
    layout: 'centered',
    backgrounds: {
      disable: true, // We use theme switching instead
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Design Tokens',
          ['Colors', 'Typography', 'Spacing', 'Shadows'],
          'Components',
          [
            'Button',
            'Input',
            'Select',
            'Checkbox',
            'Switch',
            'Slider',
            'Card',
            'Dialog',
            'Sheet',
            'Drawer',
            'Tabs',
            'Accordion',
            'Table',
            '*',
          ],
          'Hooks',
          '*',
        ],
      },
    },
  },

  decorators: [
    // Theme switching decorator
    withThemeByClassName<ReactRenderer>({
      themes: {
        light: '',
        dark: 'dark',
      },
      defaultTheme: 'light',
    }),
    // Wrapper decorator for consistent padding
    (Story) => (
      <div className="min-h-[100px] p-4">
        <Story />
      </div>
    ),
  ],

  tags: ['autodocs'],
};

export default preview;
