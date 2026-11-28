import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IvOverlayPanelComponent } from './index';

const meta: Meta<IvOverlayPanelComponent> = {
  title: 'UI/IvOverlayPanel',
  component: IvOverlayPanelComponent,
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
      ],
    },
    offset: { control: 'number' },
    open: { control: 'boolean' },
    header: { control: 'text' },
    showCloseIcon: { control: 'boolean' },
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
    placement: 'bottom-start',
    offset: 8,
    header: '',
    showCloseIcon: false,
    closeOnOutsideClick: true,
    closeOnEscape: true,
    matchAnchorWidth: false,
    ariaLabel: 'Example overlay panel',
  },
};

export default meta;
type Story = StoryObj<IvOverlayPanelComponent>;

export const Default: Story = {
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
    },
    template: `
      <div class="inline-block">
        <button
          #triggerBtn
          type="button"
          class="px-4 py-2 rounded-md border border-border bg-surface text-foreground text-sm font-medium"
          (click)="panelRef.toggle(triggerBtn)"
        >
          Toggle Overlay Panel
        </button>

        <iv-overlay-panel
          #panelRef
          [placement]="placement"
          [offset]="offset"
          [closeOnOutsideClick]="closeOnOutsideClick"
          [closeOnEscape]="closeOnEscape"
          [matchAnchorWidth]="matchAnchorWidth"
          [ariaLabel]="ariaLabel"
        >
          <div class="flex flex-col gap-2 min-w-56">
            <p class="text-sm text-foreground font-medium">Anchored Popover Content</p>
            <p class="text-xs text-muted-foreground">
              Click outside or press Escape to close this panel.
            </p>
          </div>
        </iv-overlay-panel>
      </div>
    `,
  }),
};

export const WithHeaderAndClose: Story = {
  args: {
    header: 'Quick Filters',
    showCloseIcon: true,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
    },
    template: `
      <div class="inline-block">
        <button
          #triggerBtn
          type="button"
          class="px-4 py-2 rounded-md border border-border bg-surface text-foreground text-sm font-medium"
          (click)="panelRef.toggle(triggerBtn)"
        >
          Open With Header
        </button>

        <iv-overlay-panel
          #panelRef
          [header]="header"
          [showCloseIcon]="showCloseIcon"
          [placement]="placement"
          [offset]="offset"
        >
          <div class="flex flex-col gap-3 min-w-64">
            <p class="text-sm text-muted-foreground">
              Use the header close button or press Escape to dismiss.
            </p>
          </div>
        </iv-overlay-panel>
      </div>
    `,
  }),
};

export const WithFooterActions: Story = {
  args: {
    header: 'Confirm Action',
    showCloseIcon: true,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
    },
    template: `
      <div class="inline-block">
        <button
          #triggerBtn
          type="button"
          class="px-4 py-2 rounded-md border border-border bg-surface text-foreground text-sm font-medium"
          (click)="panelRef.toggle(triggerBtn)"
        >
          Open With Footer
        </button>

        <iv-overlay-panel
          #panelRef
          [header]="header"
          [showCloseIcon]="showCloseIcon"
          [placement]="placement"
        >
          <div class="min-w-64 text-sm text-muted-foreground">
            Are you sure you want to apply these changes?
          </div>
          <div footer class="flex justify-end gap-2">
            <iv-button variant="secondary" appearance="outline" size="small" text="Cancel" (click)="panelRef.hide()" />
            <iv-button variant="primary" size="small" text="Apply" (click)="panelRef.hide()" />
          </div>
        </iv-overlay-panel>
      </div>
    `,
  }),
};
