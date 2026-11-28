import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IvOverlayComponent } from './index';

const meta: Meta<IvOverlayComponent> = {
  title: 'UI/IvOverlay',
  component: IvOverlayComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [IvButtonComponent],
    }),
  ],
  argTypes: {
    mode: {
      control: { type: 'select' },
      options: ['anchored', 'drawer', 'modal'],
    },
    placement: {
      control: { type: 'select' },
      options: [
        'top',
        'top-start',
        'top-end',
        'bottom',
        'bottom-start',
        'bottom-end',
        'left',
        'left-start',
        'left-end',
        'right',
        'right-start',
        'right-end',
        'center',
      ],
    },
    offset: { control: 'number' },
    open: { control: 'boolean' },
    closeOnOutsideClick: { control: 'boolean' },
    closeOnEscape: { control: 'boolean' },
    matchAnchorWidth: { control: 'boolean' },
    ariaLabel: { control: 'text' },
    styleClass: { control: 'text' },
    opened: { action: 'opened' },
    closed: { action: 'closed' },
  },
  args: {
    open: false,
    mode: 'modal',
    placement: 'bottom-start',
    offset: 8,
    closeOnOutsideClick: true,
    closeOnEscape: true,
    matchAnchorWidth: false,
    ariaLabel: 'Example overlay',
  },
};

export default meta;
type Story = StoryObj<IvOverlayComponent>;

export const Modal: Story = {
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      isOpen: false,
    },
    template: `
      <iv-button text="Open Modal" (click)="isOpen = true" />
      <iv-overlay
        [(open)]="isOpen"
        mode="modal"
        [closeOnOutsideClick]="closeOnOutsideClick"
        [closeOnEscape]="closeOnEscape"
        [ariaLabel]="ariaLabel"
      >
        <div class="flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-foreground">Modal Overlay</h3>
          <p class="text-sm text-muted-foreground">
            Centered modal with backdrop, scroll lock, and Escape/outside-click dismissal.
          </p>
          <div class="flex justify-end gap-2">
            <iv-button variant="secondary" appearance="outline" text="Close" (click)="isOpen = false" />
          </div>
        </div>
      </iv-overlay>
    `,
  }),
};

export const Drawer: Story = {
  args: {
    mode: 'drawer',
    placement: 'right',
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      isOpen: false,
    },
    template: `
      <iv-button text="Open Drawer" (click)="isOpen = true" />
      <iv-overlay
        [(open)]="isOpen"
        mode="drawer"
        [placement]="placement"
        [closeOnOutsideClick]="closeOnOutsideClick"
        [closeOnEscape]="closeOnEscape"
        [ariaLabel]="ariaLabel"
      >
        <div class="flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-foreground">Drawer Overlay</h3>
          <p class="text-sm text-muted-foreground">
            Edge-docked drawer supporting left, right, top, and bottom placements.
          </p>
          <div>
            <iv-button variant="secondary" appearance="outline" text="Close" (click)="isOpen = false" />
          </div>
        </div>
      </iv-overlay>
    `,
  }),
};

export const Anchored: Story = {
  args: {
    mode: 'anchored',
    placement: 'bottom-start',
    offset: 8,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      isOpen: false,
    },
    template: `
      <div class="p-12">
        <button
          #anchorTrigger
          type="button"
          class="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground"
          (click)="isOpen = !isOpen"
        >
          Toggle Anchored Overlay
        </button>

        <iv-overlay
          [(open)]="isOpen"
          mode="anchored"
          [anchor]="anchorTrigger"
          [placement]="placement"
          [offset]="offset"
          [matchAnchorWidth]="matchAnchorWidth"
          [closeOnOutsideClick]="closeOnOutsideClick"
          [closeOnEscape]="closeOnEscape"
          [ariaLabel]="ariaLabel"
        >
          <div class="flex min-w-52 flex-col gap-2">
            <p class="text-sm font-medium text-foreground">Anchored Panel</p>
            <p class="text-xs text-muted-foreground">
              Positioned relative to the trigger with viewport auto-flip and clamping.
            </p>
          </div>
        </iv-overlay>
      </div>
    `,
  }),
};

export const NonDismissible: Story = {
  args: {
    mode: 'modal',
    closeOnOutsideClick: false,
    closeOnEscape: false,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      isOpen: false,
    },
    template: `
      <iv-button text="Open Locked Modal" (click)="isOpen = true" />
      <iv-overlay
        [(open)]="isOpen"
        mode="modal"
        [closeOnOutsideClick]="false"
        [closeOnEscape]="false"
        ariaLabel="Locked Modal"
      >
        <div class="flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-foreground">Explicit Action Required</h3>
          <p class="text-sm text-muted-foreground">
            Outside click and Escape are disabled. Use the button below to close.
          </p>
          <div class="flex justify-end">
            <iv-button text="Acknowledge" (click)="isOpen = false" />
          </div>
        </div>
      </iv-overlay>
    `,
  }),
};
