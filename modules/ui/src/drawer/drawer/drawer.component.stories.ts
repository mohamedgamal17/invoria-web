import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_DRAWER_COMPONENTS, IvDrawerComponent } from '../index';

const meta: Meta<IvDrawerComponent> = {
  title: 'UI/IvDrawer',
  component: IvDrawerComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [IvButtonComponent, ...IV_DRAWER_COMPONENTS],
    }),
  ],
  argTypes: {
    visible: { control: 'boolean' },
    position: {
      control: { type: 'select' },
      options: ['left', 'right', 'top', 'bottom', 'start', 'end'],
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl', 'full'],
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'floating', 'flush'],
    },
    backdrop: { control: 'boolean' },
    lockScroll: { control: 'boolean' },
    closable: { control: 'boolean' },
    showHandle: { control: 'boolean' },
    closeOnEscape: { control: 'boolean' },
    closeOnOutsideClick: { control: 'boolean' },
    closeOnBackdropClick: { control: 'boolean' },
    closeDuration: { control: { type: 'number', min: 0, max: 1000, step: 20 } },
    opened: { action: 'opened' },
    closed: { action: 'closed' },
  },
  args: {
    visible: false,
    position: 'right',
    size: 'md',
    variant: 'default',
    backdrop: true,
    lockScroll: true,
    closable: true,
    showHandle: false,
    closeOnEscape: true,
    closeOnOutsideClick: true,
    closeOnBackdropClick: true,
    closeDuration: 240,
  },
};

export default meta;
type Story = StoryObj<IvDrawerComponent>;

function renderDrawer(
  args: Record<string, unknown>,
  options: {
    title?: string;
    description?: string;
    includeFooter?: boolean;
    longContent?: boolean;
  } = {},
) {
  const {
    title = 'Drawer Title',
    description = 'Supporting context for the content below.',
    includeFooter = true,
    longContent = false,
  } = options;

  const paragraphs = longContent ? Array.from({ length: 18 }, (_, index) => index + 1) : [];

  return {
    props: {
      ...args,
      isOpen: args['visible'],
      drawerTitle: title,
      drawerDescription: description,
      includeFooter,
      paragraphs,
    },
    template: `
      <iv-button text="Open Drawer" (click)="isOpen = true" />
      <iv-drawer
        [(visible)]="isOpen"
        [position]="position"
        [size]="size"
        [variant]="variant"
        [backdrop]="backdrop"
        [lockScroll]="lockScroll"
        [closable]="closable"
        [showHandle]="showHandle"
        [closeOnEscape]="closeOnEscape"
        [closeOnOutsideClick]="closeOnOutsideClick"
        [closeOnBackdropClick]="closeOnBackdropClick"
        [closeDuration]="closeDuration"
        (opened)="opened()"
        (closed)="closed($event)"
      >
        @if (drawerTitle || drawerDescription) {
          <iv-drawer-header>
            @if (drawerTitle) {
              <iv-drawer-title>{{ drawerTitle }}</iv-drawer-title>
            }
            @if (drawerDescription) {
              <iv-drawer-description>{{ drawerDescription }}</iv-drawer-description>
            }
          </iv-drawer-header>
        }

        <iv-drawer-body>
          <p class="m-0 text-sm text-muted-foreground">
            This drawer composes <code>iv-drawer-header</code>, <code>iv-drawer-title</code>,
            <code>iv-drawer-description</code>, <code>iv-drawer-body</code>, and
            <code>iv-drawer-footer</code> on top of <code>iv-overlay</code> with semantic tokens.
          </p>
          @for (itemNumber of paragraphs; track itemNumber) {
            <p class="m-0 text-sm text-foreground">
              Scrollable content block #{{ itemNumber }} demonstrating sticky header and footer chrome.
            </p>
          }
        </iv-drawer-body>

        @if (includeFooter) {
          <iv-drawer-footer>
            <iv-button text="Cancel" variant="secondary" appearance="outline" (click)="isOpen = false" />
            <iv-button text="Save Changes" (click)="isOpen = false" />
          </iv-drawer-footer>
        }
      </iv-drawer>
    `,
  };
}

export const Default: Story = {
  render: (args) => renderDrawer(args as Record<string, unknown>),
};

export const LeftPosition: Story = {
  args: { position: 'left', size: 'sm' },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: 'Navigation Menu',
      description: 'Slides smoothly from the left edge.',
    }),
};

export const TopPosition: Story = {
  args: { position: 'top', size: 'sm', showHandle: true },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: 'Quick Search',
      description: 'Slides smoothly down from the top edge.',
    }),
};

export const BottomSheet: Story = {
  args: { position: 'bottom', size: 'md', showHandle: true },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: 'Filter Results',
      description: 'Modern mobile-friendly bottom sheet with a handle bar.',
    }),
};

export const FloatingVariant: Story = {
  args: { position: 'right', size: 'md', variant: 'floating' },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: 'Floating Inspector',
      description: 'Detached from the viewport edge with rounded corners.',
    }),
};

export const FlushVariant: Story = {
  args: { position: 'right', size: 'lg', variant: 'flush' },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: 'Edge-to-Edge Content',
      description: 'Zero body padding for embedded tables, lists, or maps.',
    }),
};

export const FullSize: Story = {
  args: { position: 'right', size: 'full' },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: 'Full Viewport Drawer',
      description: 'Covers the entire viewport seamlessly.',
    }),
};

export const NonModalNoBackdrop: Story = {
  args: { position: 'right', size: 'sm', backdrop: false, lockScroll: false },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: 'Side Inspector',
      description: 'Allows interacting with the page behind the drawer.',
    }),
};

export const NonClosable: Story = {
  args: { closable: false },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: 'Required Review',
      description: 'Escape, backdrop click, and close button are disabled.',
    }),
};

export const HeaderlessAndFooterless: Story = {
  args: { closable: false, size: 'sm' },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: '',
      description: '',
      includeFooter: false,
    }),
};

export const LongScrollableContent: Story = {
  args: { position: 'right', size: 'md' },
  render: (args) =>
    renderDrawer(args as Record<string, unknown>, {
      title: 'Activity Log',
      description: 'Header and footer remain pinned while body scrolls.',
      longContent: true,
    }),
};
