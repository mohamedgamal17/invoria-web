import type { Meta, StoryObj } from '@storybook/angular';
import { IvSelectComponent } from '../select';
import { IvSelectEmptyComponent } from './select-empty.component';

const meta: Meta<IvSelectEmptyComponent> = {
  title: 'UI/Select/Empty',
  component: IvSelectEmptyComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvSelectEmptyComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvSelectComponent, IvSelectEmptyComponent] },
    template: `<iv-select [open]="true"><iv-select-empty>No options available</iv-select-empty></iv-select>`,
  }),
};
