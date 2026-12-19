import type { Meta, StoryObj } from '@storybook/angular';
import { IvListItemComponent } from '../list-item';
import { IvListItemLabelComponent } from './list-item-label.component';

const meta: Meta<IvListItemLabelComponent> = {
  title: 'UI/List/ItemLabel',
  component: IvListItemLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvListItemLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvListItemComponent, IvListItemLabelComponent] },
    template: `<iv-list-item><iv-list-item-label>Dashboard</iv-list-item-label></iv-list-item>`,
  }),
};
