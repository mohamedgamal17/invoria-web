import type { Meta, StoryObj } from '@storybook/angular';
import { IvSelectComponent } from '../select';
import { IvSelectPlaceholderComponent } from './select-placeholder.component';

const meta: Meta<IvSelectPlaceholderComponent> = {
  title: 'UI/Select/Placeholder',
  component: IvSelectPlaceholderComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvSelectPlaceholderComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvSelectComponent, IvSelectPlaceholderComponent] },
    template: `<iv-select><iv-select-placeholder>Choose an option...</iv-select-placeholder></iv-select>`,
  }),
};
