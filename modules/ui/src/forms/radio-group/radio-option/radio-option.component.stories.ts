import type { Meta, StoryObj } from '@storybook/angular';
import { IvRadioOptionComponent } from './radio-option.component';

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
    label: { control: 'text' },
    description: { control: 'text' },
    value: { control: 'text' },
  },
  args: {
    value: 'option-1',
    label: 'Radio Option',
    description: 'Optional helper description for this choice.',
    size: 'md',
    labelPosition: 'end',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<IvRadioOptionComponent<string>>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    disabled: true,
    label: 'Disabled Radio Option',
  },
};
