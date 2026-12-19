import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import {
  IvDialogComponent,
  IvDialogFooterComponent,
  IvDialogHeaderComponent,
  IvDialogTitleComponent,
} from '../index';

const meta: Meta<IvDialogComponent> = {
  title: 'UI/IvDialog',
  component: IvDialogComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        IvButtonComponent,
        IvDialogComponent,
        IvDialogHeaderComponent,
        IvDialogTitleComponent,
        IvDialogFooterComponent,
      ],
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
    closable: true,
    draggable: false,
    resizable: false,
    closeOnEscape: true,
    closeOnOutsideClick: true,
  },
};

export default meta;
type Story = StoryObj<IvDialogComponent>;

function renderDialog(args: Record<string, unknown>, dialogTitle: string) {
  return {
    props: {
      ...args,
      isOpen: args['visible'],
      dialogTitle,
    },
    template: `
      <iv-button text="Open Dialog" (click)="isOpen = true" />
      <iv-dialog
        [(visible)]="isOpen"
        [position]="position"
        [size]="size"
        [closable]="closable"
        [draggable]="draggable"
        [resizable]="resizable"
        [closeOnEscape]="closeOnEscape"
        [closeOnOutsideClick]="closeOnOutsideClick"
        (opened)="opened()"
        (closed)="closed($event)"
      >
        @if (dialogTitle) {
          <iv-dialog-header>
            <iv-dialog-title>{{ dialogTitle }}</iv-dialog-title>
          </iv-dialog-header>
        }
        <p class="m-0 text-sm text-muted-foreground">
          This dialog composes <code>iv-overlay</code> and <code>iv-card</code> with semantic tokens.
        </p>
        <div ivDialogFooter class="flex gap-2">
          <iv-button text="Cancel" variant="secondary" appearance="outline" (click)="isOpen = false" />
          <iv-button text="Confirm" (click)="isOpen = false" />
        </div>
      </iv-dialog>
    `,
  };
}

export const Default: Story = {
  render: (args) => renderDialog(args as Record<string, unknown>, 'Dialog Header'),
};

export const DraggableAndResizable: Story = {
  args: {
    draggable: true,
    resizable: true,
    size: 'md',
  },
  render: (args) => renderDialog(args as Record<string, unknown>, 'Draggable & Resizable Dialog'),
};

export const TopRightPosition: Story = {
  args: {
    position: 'top-right',
    size: 'sm',
  },
  render: (args) => renderDialog(args as Record<string, unknown>, 'Top Right Dialog'),
};

export const LargeSize: Story = {
  args: {
    size: 'lg',
  },
  render: (args) => renderDialog(args as Record<string, unknown>, 'Large Dialog'),
};

export const NonClosable: Story = {
  args: {
    closable: false,
  },
  render: (args) => renderDialog(args as Record<string, unknown>, 'Required Action'),
};

export const Headerless: Story = {
  args: {
    closable: false,
    size: 'sm',
  },
  render: (args) => renderDialog(args as Record<string, unknown>, ''),
};
