import type { Meta, StoryObj } from '@storybook/angular';
import { IvSelectComponent } from '../select';
import { IvSelectValueComponent } from './select-value.component';

const meta: Meta<IvSelectValueComponent> = {
  title: 'UI/Select/Value',
  component: IvSelectValueComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvSelectValueComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvSelectComponent, IvSelectValueComponent] },
    template: `<iv-select><iv-select-value>Selected value</iv-select-value></iv-select>`,
  }),
};
