import type { Meta, StoryObj } from '@storybook/angular';
import { IvRadioOptionComponent } from '../radio-option';
import { IvRadioOptionLabelComponent } from './radio-option-label.component';

const meta: Meta<IvRadioOptionLabelComponent> = {
  title: 'UI/RadioGroup/OptionLabel',
  component: IvRadioOptionLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvRadioOptionLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvRadioOptionComponent, IvRadioOptionLabelComponent] },
    template: `<iv-radio-option value="card"><iv-radio-option-label>Credit Card</iv-radio-option-label></iv-radio-option>`,
  }),
};
