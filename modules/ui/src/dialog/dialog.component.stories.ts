import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { IvButtonComponent } from '../button';
import { IvDialogComponent } from './index';

const meta: Meta<IvDialogComponent> = {
  title: 'UI/IvDialog',
  component: IvDialogComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [IvButtonComponent],
    }),
  ],
  argTypes: {
    visible: { control: 'boolean' },
    position: {
      control: { type: 'select' },
      options: [
        'center',
        'top',
        'bottom',
        'left',
        'right',
        'top-left',
        'top-right',
        'bottom-left',
        'bottom-right',
      ],
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    header: { control: 'text' },
    closable: { control: 'boolean' },
    draggable: { control: 'boolean' },
    resizable: { control: 'boolean' },
    closeOnEscape: { control: 'boolean' },
    closeOnOutsideClick: { control: 'boolean' },
    opened: { action: 'opened' },
    closed: { action: 'closed' },
  },
  args: {
    visible: false,
    position: 'center',
    size: 'md',
    header: 'Dialog Header',
    closable: true,
    draggable: false,
    resizable: false,
    closeOnEscape: true,
    closeOnOutsideClick: true,
  },
};

export default meta;
type Story = StoryObj<IvDialogComponent>;

export const Default: Story = {
  render: (args) => ({
    props: {
      ...args,
      isOpen: args.visible,
    },
    template: `
      <iv-button text="Open Dialog" (click)="isOpen = true" />
      <iv-dialog
        [(visible)]="isOpen"
        [position]="position"
        [size]="size"
        [header]="header"
        [closable]="closable"
        [draggable]="draggable"
        [resizable]="resizable"
        [closeOnEscape]="closeOnEscape"
        [closeOnOutsideClick]="closeOnOutsideClick"
        (opened)="opened()"
        (closed)="closed($event)"
      >
        <p class="m-0 text-sm text-muted-foreground">
          This dialog composes <code>iv-overlay</code> and <code>iv-card</code> with semantic tokens.
        </p>
        <div ivDialogFooter class="flex gap-2">
          <iv-button text="Cancel" variant="secondary" appearance="outline" (click)="isOpen = false" />
          <iv-button text="Confirm" (click)="isOpen = false" />
        </div>
      </iv-dialog>
    `,
  }),
};

export const DraggableAndResizable: Story = {
  args: {
    header: 'Draggable & Resizable Dialog',
    draggable: true,
    resizable: true,
    size: 'md',
  },
  render: Default.render,
};

export const TopRightPosition: Story = {
  args: {
    header: 'Top Right Dialog',
    position: 'top-right',
    size: 'sm',
  },
  render: Default.render,
};

export const LargeSize: Story = {
  args: {
    header: 'Large Dialog',
    size: 'lg',
  },
  render: Default.render,
};

export const NonClosable: Story = {
  args: {
    header: 'Required Action',
    closable: false,
  },
  render: (args) => ({
    props: {
      ...args,
      isOpen: args.visible,
    },
    template: `
      <iv-button text="Open Non-Closable Dialog" (click)="isOpen = true" />
      <iv-dialog
        [(visible)]="isOpen"
        [position]="position"
        [size]="size"
        [header]="header"
        [closable]="closable"
      >
        <p class="m-0 text-sm text-muted-foreground">
          Escape, outside click, and the header close button are disabled when <code>closable</code> is false.
        </p>
        <div ivDialogFooter>
          <iv-button text="Acknowledge" (click)="isOpen = false" />
        </div>
      </iv-dialog>
    `,
  }),
};

export const Headerless: Story = {
  args: {
    header: '',
    closable: false,
    size: 'sm',
  },
  render: (args) => ({
    props: {
      ...args,
      isOpen: args.visible,
    },
    template: `
      <iv-button text="Open Headerless Dialog" (click)="isOpen = true" />
      <iv-dialog
        [(visible)]="isOpen"
        [position]="position"
        [size]="size"
        [header]="header"
        [closable]="closable"
      >
        <p class="m-0 text-sm text-foreground">
          Minimal dialog without a header bar.
        </p>
        <div ivDialogFooter>
          <iv-button text="Done" (click)="isOpen = false" />
        </div>
      </iv-dialog>
    `,
  }),
};
