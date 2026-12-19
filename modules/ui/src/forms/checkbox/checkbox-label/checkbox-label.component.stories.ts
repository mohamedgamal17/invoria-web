import type { Meta, StoryObj } from '@storybook/angular';
import { IvCheckboxComponent } from '../checkbox';
import { IvCheckboxLabelComponent } from './checkbox-label.component';

const meta: Meta<IvCheckboxLabelComponent> = {
  title: 'UI/Checkbox/Label',
  component: IvCheckboxLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvCheckboxLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvCheckboxComponent, IvCheckboxLabelComponent] },
    template: `<iv-checkbox><iv-checkbox-label>Accept terms</iv-checkbox-label></iv-checkbox>`,
  }),
};
