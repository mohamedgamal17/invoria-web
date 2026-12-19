import type { Meta, StoryObj } from '@storybook/angular';
import { ArrowRight, Download, LoaderCircle, LucideAngularModule, Plus, Save, Trash2 } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS, IvButtonComponent } from '../index';

const meta: Meta<IvButtonComponent> = {
  title: 'UI/IvButton',
  component: IvButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary'],
    },
    appearance: {
      control: { type: 'select' },
      options: ['solid', 'outline', 'ghost', 'link'],
    },
    shape: {
      control: { type: 'select' },
      options: ['default', 'rounded', 'pill'],
    },
    type: {
      control: { type: 'select' },
      options: ['button', 'submit', 'reset'],
    },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    styleClass: { control: 'text' },
    ariaLabel: { control: 'text' },
    click: { action: 'clicked' },
  },
  args: {
    size: 'md',
    variant: 'primary',
    appearance: 'solid',
    shape: 'default',
    loading: false,
    disabled: false,
    fullWidth: false,
  },
};

export default meta;
type Story = StoryObj<IvButtonComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [...IV_BUTTON_COMPONENTS] },
    template: `
      <iv-button
        [size]="size"
        [variant]="variant"
        [appearance]="appearance"
        [shape]="shape"
        [loading]="loading"
        [disabled]="disabled"
        [fullWidth]="fullWidth"
        (click)="click($event)"
      >
        <iv-button-label>Save Changes</iv-button-label>
      </iv-button>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_BUTTON_COMPONENTS] },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <iv-button variant="primary">Primary</iv-button>
        <iv-button variant="secondary">Secondary</iv-button>
      </div>
    `,
  }),
};

export const Appearances: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_BUTTON_COMPONENTS] },
    template: `
      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-3">
          <iv-button variant="primary" appearance="solid">Primary Solid</iv-button>
          <iv-button variant="primary" appearance="outline">Primary Outline</iv-button>
          <iv-button variant="primary" appearance="ghost">Primary Ghost</iv-button>
          <iv-button variant="primary" appearance="link">Primary Link</iv-button>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <iv-button variant="secondary" appearance="solid">Secondary Solid</iv-button>
          <iv-button variant="secondary" appearance="outline">Secondary Outline</iv-button>
          <iv-button variant="secondary" appearance="ghost">Secondary Ghost</iv-button>
          <iv-button variant="secondary" appearance="link">Secondary Link</iv-button>
        </div>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_BUTTON_COMPONENTS] },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <iv-button size="xs">Extra Small (xs)</iv-button>
        <iv-button size="sm">Small (sm)</iv-button>
        <iv-button size="md">Medium (md)</iv-button>
        <iv-button size="lg">Large (lg)</iv-button>
        <iv-button size="xl">Extra Large (xl)</iv-button>
      </div>
    `,
  }),
};

export const WithIcons: Story = {
  render: () => ({
    props: {
      plusIcon: Plus,
      arrowRightIcon: ArrowRight,
      downloadIcon: Download,
      trashIcon: Trash2,
    },
    moduleMetadata: { imports: [...IV_BUTTON_COMPONENTS, LucideAngularModule] },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <iv-button>
          <iv-button-icon><lucide-icon [img]="plusIcon" [size]="16" /></iv-button-icon>
          <iv-button-label>Create Item</iv-button-label>
        </iv-button>
        <iv-button variant="secondary" appearance="outline">
          <iv-button-label>Continue</iv-button-label>
          <iv-button-icon><lucide-icon [img]="arrowRightIcon" [size]="16" /></iv-button-icon>
        </iv-button>
        <iv-button variant="primary" appearance="ghost" ariaLabel="Download report">
          <iv-button-icon><lucide-icon [img]="downloadIcon" [size]="16" /></iv-button-icon>
        </iv-button>
        <iv-button variant="secondary" appearance="ghost" ariaLabel="Delete item">
          <iv-button-icon><lucide-icon [img]="trashIcon" [size]="16" /></iv-button-icon>
        </iv-button>
      </div>
    `,
  }),
};

export const Loading: Story = {
  render: () => ({
    props: { saveIcon: Save, loaderIcon: LoaderCircle },
    moduleMetadata: { imports: [...IV_BUTTON_COMPONENTS, LucideAngularModule] },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <iv-button [loading]="true" ariaLabel="Saving">Save</iv-button>
        <iv-button [loading]="true">
          <iv-button-loading>
            <lucide-icon [img]="loaderIcon" [size]="16" class="iv-btn__spinner" aria-hidden="true" />
            <span>Saving...</span>
          </iv-button-loading>
          Save
        </iv-button>
        <iv-button [loading]="false">
          <iv-button-icon><lucide-icon [img]="saveIcon" [size]="16" /></iv-button-icon>
          <iv-button-label>Ready</iv-button-label>
        </iv-button>
      </div>
    `,
  }),
};
