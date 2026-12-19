import type { Meta, StoryObj } from '@storybook/angular';
import {
  IvCheckboxComponent,
  IvCheckboxDescriptionComponent,
  IvCheckboxLabelComponent,
} from '../index';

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
    styleClass: { control: 'text' },
  },
  args: {
    checked: false,
    indeterminate: false,
    disabled: false,
    required: false,
    size: 'md',
    labelPosition: 'end',
  },
};

export default meta;
type Story = StoryObj<IvCheckboxComponent>;

const checkboxImports = [
  IvCheckboxComponent,
  IvCheckboxLabelComponent,
  IvCheckboxDescriptionComponent,
];

export const Default: Story = {
  render: (args) => ({
    props: { ...args, labelText: 'Accept terms and conditions', descriptionText: 'You agree to our Terms of Service and Privacy Policy.' },
    moduleMetadata: { imports: checkboxImports },
    template: `
      <iv-checkbox
        [checked]="checked"
        [indeterminate]="indeterminate"
        [disabled]="disabled"
        [required]="required"
        [size]="size"
        [labelPosition]="labelPosition"
      >
        <iv-checkbox-label>{{ labelText }}</iv-checkbox-label>
        <iv-checkbox-description>{{ descriptionText }}</iv-checkbox-description>
      </iv-checkbox>
    `,
  }),
};

export const Checked: Story = {
  args: {
    checked: true,
  },
  render: (args) => ({
    props: { ...args, labelText: 'Email notifications enabled', descriptionText: 'Receive daily summary digests.' },
    moduleMetadata: { imports: checkboxImports },
    template: `
      <iv-checkbox
        [checked]="checked"
        [indeterminate]="indeterminate"
        [disabled]="disabled"
        [required]="required"
        [size]="size"
        [labelPosition]="labelPosition"
      >
        <iv-checkbox-label>{{ labelText }}</iv-checkbox-label>
        <iv-checkbox-description>{{ descriptionText }}</iv-checkbox-description>
      </iv-checkbox>
    `,
  }),
};

export const Indeterminate: Story = {
  args: {
    indeterminate: true,
  },
  render: (args) => ({
    props: { ...args, labelText: 'Select all permissions', descriptionText: 'Some permissions in this group are currently selected.' },
    moduleMetadata: { imports: checkboxImports },
    template: `
      <iv-checkbox
        [checked]="checked"
        [indeterminate]="indeterminate"
        [disabled]="disabled"
        [required]="required"
        [size]="size"
        [labelPosition]="labelPosition"
      >
        <iv-checkbox-label>{{ labelText }}</iv-checkbox-label>
        <iv-checkbox-description>{{ descriptionText }}</iv-checkbox-description>
      </iv-checkbox>
    `,
  }),
};

export const LabelPositions: Story = {
  render: () => ({
    moduleMetadata: { imports: checkboxImports },
    template: `
      <div class="flex flex-col gap-4">
        <iv-checkbox labelPosition="end" [checked]="true">
          <iv-checkbox-label>Label at end (default)</iv-checkbox-label>
          <iv-checkbox-description>Checkbox appears before the label.</iv-checkbox-description>
        </iv-checkbox>
        <iv-checkbox labelPosition="start" [checked]="true">
          <iv-checkbox-label>Label at start</iv-checkbox-label>
          <iv-checkbox-description>Checkbox appears after the label.</iv-checkbox-description>
        </iv-checkbox>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    moduleMetadata: { imports: checkboxImports },
    template: `
      <div class="flex flex-col gap-3">
        <iv-checkbox size="xs" [checked]="true">
          <iv-checkbox-label>Extra Small (xs)</iv-checkbox-label>
        </iv-checkbox>
        <iv-checkbox size="sm" [checked]="true">
          <iv-checkbox-label>Small (sm)</iv-checkbox-label>
        </iv-checkbox>
        <iv-checkbox size="md" [checked]="true">
          <iv-checkbox-label>Medium (md)</iv-checkbox-label>
        </iv-checkbox>
        <iv-checkbox size="lg" [checked]="true">
          <iv-checkbox-label>Large (lg)</iv-checkbox-label>
        </iv-checkbox>
        <iv-checkbox size="xl" [checked]="true">
          <iv-checkbox-label>Extra Large (xl)</iv-checkbox-label>
        </iv-checkbox>
      </div>
    `,
  }),
};

export const RequiredAndDisabled: Story = {
  render: () => ({
    moduleMetadata: { imports: checkboxImports },
    template: `
      <div class="flex flex-col gap-3">
        <iv-checkbox [required]="true">
          <iv-checkbox-label>Required agreement</iv-checkbox-label>
        </iv-checkbox>
        <iv-checkbox [disabled]="true">
          <iv-checkbox-label>Disabled unchecked</iv-checkbox-label>
        </iv-checkbox>
        <iv-checkbox [disabled]="true" [checked]="true">
          <iv-checkbox-label>Disabled checked</iv-checkbox-label>
        </iv-checkbox>
        <iv-checkbox [disabled]="true" [indeterminate]="true">
          <iv-checkbox-label>Disabled indeterminate</iv-checkbox-label>
        </iv-checkbox>
      </div>
    `,
  }),
};
