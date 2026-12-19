import type { Meta, StoryObj } from '@storybook/angular';
import { IvCheckboxComponent } from '../checkbox';
import { IvCheckboxDescriptionComponent } from './checkbox-description.component';

const meta: Meta<IvCheckboxDescriptionComponent> = {
  title: 'UI/Checkbox/Description',
  component: IvCheckboxDescriptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvCheckboxDescriptionComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvCheckboxComponent, IvCheckboxDescriptionComponent] },
    template: `<iv-checkbox><iv-checkbox-description>We will only use this for order updates.</iv-checkbox-description></iv-checkbox>`,
  }),
};
