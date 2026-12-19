import type { Meta, StoryObj } from '@storybook/angular';
import { IvRadioGroupComponent } from '../radio-group';
import { IvRadioGroupLabelComponent } from './radio-group-label.component';

const meta: Meta<IvRadioGroupLabelComponent> = {
  title: 'UI/RadioGroup/Label',
  component: IvRadioGroupLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvRadioGroupLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvRadioGroupComponent, IvRadioGroupLabelComponent] },
    template: `<iv-radio-group><iv-radio-group-label>Payment Method</iv-radio-group-label></iv-radio-group>`,
  }),
};
