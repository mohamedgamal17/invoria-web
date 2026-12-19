import type { Meta, StoryObj } from '@storybook/angular';
import { IvRadioOptionComponent } from '../radio-option';
import { IvRadioOptionDescriptionComponent } from './radio-option-description.component';

const meta: Meta<IvRadioOptionDescriptionComponent> = {
  title: 'UI/RadioGroup/OptionDescription',
  component: IvRadioOptionDescriptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvRadioOptionDescriptionComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvRadioOptionComponent, IvRadioOptionDescriptionComponent] },
    template: `<iv-radio-option value="card"><iv-radio-option-description>Pay instantly with Visa or Mastercard.</iv-radio-option-description></iv-radio-option>`,
  }),
};
