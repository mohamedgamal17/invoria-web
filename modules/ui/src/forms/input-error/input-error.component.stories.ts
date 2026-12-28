import type { Meta, StoryObj } from '@storybook/angular';
import { IvLabelComponent, IvLabelTextComponent } from '../label';
import { IvTextInputComponent } from '../inputs';
import { IvInputErrorComponent } from './input-error.component';

const meta: Meta<IvInputErrorComponent> = {
  title: 'UI/Forms/IvInputError',
  component: IvInputErrorComponent,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    showIcon: { control: 'boolean' },
    domId: { control: 'text' },
    ariaLabel: { control: 'text' },
    styleClass: { control: 'text' },
  },
  args: {
    size: 'xs',
    showIcon: false,
  },
};

export default meta;
type Story = StoryObj<IvInputErrorComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [IvInputErrorComponent] },
    template: `
      <iv-input-error
        [size]="size"
        [showIcon]="showIcon"
        [domId]="domId"
        [ariaLabel]="ariaLabel"
        [styleClass]="styleClass"
      >
        Quantity must be at least 1.
      </iv-input-error>
    `,
  }),
};

export const WithIcon: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvInputErrorComponent] },
    template: `
      <iv-input-error [showIcon]="true">Price must be greater than zero.</iv-input-error>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvInputErrorComponent] },
    template: `
      <div class="flex flex-col gap-2">
        <iv-input-error size="xs">Extra small (xs) error message</iv-input-error>
        <iv-input-error size="sm">Small (sm) error message</iv-input-error>
        <iv-input-error size="md">Medium (md) error message</iv-input-error>
        <iv-input-error size="lg">Large (lg) error message</iv-input-error>
        <iv-input-error size="xl">Extra large (xl) error message</iv-input-error>
      </div>
    `,
  }),
};

export const InFormField: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [
        IvLabelComponent,
        IvLabelTextComponent,
        IvTextInputComponent,
        IvInputErrorComponent,
      ],
    },
    template: `
      <div class="flex max-w-sm flex-col gap-1.5">
        <iv-label htmlFor="demo-email" [required]="true" size="sm">
          <iv-label-text>Email address</iv-label-text>
        </iv-label>
        <iv-text-input
          domId="demo-email"
          type="email"
          placeholder="you@company.com"
          [valid]="false"
        />
        <iv-input-error domId="demo-email-error">Please enter a valid email address.</iv-input-error>
      </div>
    `,
  }),
};
