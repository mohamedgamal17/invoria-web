import type { Meta, StoryObj } from '@storybook/angular';
import { IvRadioOptionComponent } from './radio-option.component';
import { IvRadioOptionDescriptionComponent } from '../radio-option-description';
import { IvRadioOptionLabelComponent } from '../radio-option-label';

const meta: Meta<IvRadioOptionComponent<string>> = {
  title: 'UI/Forms/IvRadioOption',
  component: IvRadioOptionComponent,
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
    disabled: { control: 'boolean' },
    value: { control: 'text' },
  },
  args: {
    value: 'option-1',
    size: 'md',
    labelPosition: 'end',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<IvRadioOptionComponent<string>>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, optionLabel: 'Radio Option', optionDescription: 'Optional helper description for this choice.' },
    moduleMetadata: {
      imports: [IvRadioOptionComponent, IvRadioOptionLabelComponent, IvRadioOptionDescriptionComponent],
    },
    template: `
      <iv-radio-option
        [value]="value"
        [size]="size"
        [labelPosition]="labelPosition"
        [disabled]="disabled"
      >
        <iv-radio-option-label>{{ optionLabel }}</iv-radio-option-label>
        <iv-radio-option-description>{{ optionDescription }}</iv-radio-option-description>
      </iv-radio-option>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: [IvRadioOptionComponent, IvRadioOptionLabelComponent],
    },
    template: `
      <iv-radio-option
        [value]="value"
        [size]="size"
        [labelPosition]="labelPosition"
        [disabled]="disabled"
      >
        <iv-radio-option-label>Disabled Radio Option</iv-radio-option-label>
      </iv-radio-option>
    `,
  }),
};
