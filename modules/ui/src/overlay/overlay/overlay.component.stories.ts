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
    backdrop: { control: 'boolean' },
    lockScroll: { control: 'boolean' },
    ariaModal: { control: 'boolean' },
    autoFocus: { control: 'boolean' },
    closeOnOutsideClick: { control: 'boolean' },
    closeOnEscape: { control: 'boolean' },
    matchAnchorWidth: { control: 'boolean' },
    ariaLabel: { control: 'text' },
    rootStyleClass: { control: 'text' },
    styleClass: { control: 'text' },
    opened: { action: 'opened' },
    closed: { action: 'closed' },
  },
  args: {
    open: false,
    placement: 'bottom-start',
    offset: 8,
    backdrop: false,
    lockScroll: false,
    ariaModal: false,
    autoFocus: false,
    closeOnOutsideClick: true,
    closeOnEscape: true,
    matchAnchorWidth: false,
    ariaLabel: 'Example overlay',
  },
};

export default meta;
type Story = StoryObj<IvOverlayComponent>;

export const Anchored: Story = {
  args: {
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

export const CenteredModal: Story = {
  args: {
    backdrop: true,
    lockScroll: true,
    ariaModal: true,
    autoFocus: true,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      isOpen: false,
    },
    template: `
      <iv-button text="Open Modal" (click)="isOpen = true" />
      <iv-overlay
        [(open)]="isOpen"
        [backdrop]="true"
        [lockScroll]="true"
        role="dialog"
        [ariaModal]="true"
        [autoFocus]="true"
        [closeOnOutsideClick]="closeOnOutsideClick"
        [closeOnEscape]="closeOnEscape"
        [ariaLabel]="ariaLabel"
        rootStyleClass="items-center justify-center p-4"
        styleClass="w-full max-w-lg"
      >
        <div class="flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-foreground">Modal Overlay</h3>
          <p class="text-sm text-muted-foreground">
            Composed using generic iv-overlay inputs plus rootStyleClass/styleClass.
          </p>
          <div class="flex justify-end gap-2">
            <iv-button variant="secondary" appearance="outline" text="Close" (click)="isOpen = false" />
          </div>
        </div>
      </iv-overlay>
    `,
  }),
};

export const EdgeDrawer: Story = {
  args: {
    backdrop: true,
    lockScroll: true,
    ariaModal: true,
    autoFocus: true,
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
        [backdrop]="true"
        [lockScroll]="true"
        role="dialog"
        [ariaModal]="true"
        [autoFocus]="true"
        [closeOnOutsideClick]="closeOnOutsideClick"
        [closeOnEscape]="closeOnEscape"
        [ariaLabel]="ariaLabel"
        rootStyleClass="justify-end items-stretch"
        styleClass="h-full w-96 max-w-full rounded-none"
      >
        <div class="flex flex-col gap-4">
          <h3 class="text-lg font-semibold text-foreground">Drawer Overlay</h3>
          <p class="text-sm text-muted-foreground">
            Edge-docked drawer styled entirely from the consuming component.
          </p>
          <div>
            <iv-button variant="secondary" appearance="outline" text="Close" (click)="isOpen = false" />
          </div>
        </div>
      </iv-overlay>
    `,
  }),
};

export const NonDismissible: Story = {
  args: {
    backdrop: true,
    lockScroll: true,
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
        [backdrop]="true"
        [lockScroll]="true"
        role="dialog"
        [ariaModal]="true"
        [autoFocus]="true"
        [closeOnOutsideClick]="false"
        [closeOnEscape]="false"
        ariaLabel="Locked Modal"
        rootStyleClass="items-center justify-center p-4"
        styleClass="w-full max-w-md"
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
