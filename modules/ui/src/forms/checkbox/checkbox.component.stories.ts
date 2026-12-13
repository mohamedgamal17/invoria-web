import type { Meta, StoryObj } from '@storybook/angular';
import { IvCheckboxComponent } from './index';

const meta: Meta<IvCheckboxComponent> = {
  title: 'UI/Forms/IvCheckbox',
  component: IvCheckboxComponent,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    labelPosition: {
      control: { type: 'select' },
      options: ['start', 'end'],
    },
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    label: { control: 'text' },
    description: { control: 'text' },
    styleClass: { control: 'text' },
  },
  args: {
    checked: false,
    indeterminate: false,
    disabled: false,
    required: false,
    size: 'md',
    labelPosition: 'end',
    label: 'Accept terms and conditions',
    description: 'You agree to our Terms of Service and Privacy Policy.',
  },
};

export default meta;
type Story = StoryObj<IvCheckboxComponent>;

export const Default: Story = {};

export const Checked: Story = {
  args: {
    checked: true,
    label: 'Email notifications enabled',
    description: 'Receive daily summary digests.',
  },
};

export const Indeterminate: Story = {
  args: {
    indeterminate: true,
    label: 'Select all permissions',
    description: 'Some permissions in this group are currently selected.',
  },
};

export const LabelPositions: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-4">
        <iv-checkbox
          label="Label at end (default)"
          description="Checkbox appears before the label."
          labelPosition="end"
          [checked]="true"
        />
        <iv-checkbox
          label="Label at start"
          description="Checkbox appears after the label."
          labelPosition="start"
          [checked]="true"
        />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-3">
        <iv-checkbox size="xs" label="Extra Small (xs)" [checked]="true" />
        <iv-checkbox size="sm" label="Small (sm)" [checked]="true" />
        <iv-checkbox size="md" label="Medium (md)" [checked]="true" />
        <iv-checkbox size="lg" label="Large (lg)" [checked]="true" />
        <iv-checkbox size="xl" label="Extra Large (xl)" [checked]="true" />
      </div>
    `,
  }),
};

export const RequiredAndDisabled: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-3">
        <iv-checkbox label="Required agreement" [required]="true" />
        <iv-checkbox label="Disabled unchecked" [disabled]="true" />
        <iv-checkbox label="Disabled checked" [disabled]="true" [checked]="true" />
        <iv-checkbox label="Disabled indeterminate" [disabled]="true" [indeterminate]="true" />
      </div>
    `,
  }),
};
