import type { Meta, StoryObj } from '@storybook/angular';
import { IvTreeItemComponent } from '../tree-item';
import { IvTreeItemLabelComponent } from './tree-item-label.component';

const meta: Meta<IvTreeItemLabelComponent> = {
  title: 'UI/Tree/ItemLabel',
  component: IvTreeItemLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTreeItemLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTreeItemComponent, IvTreeItemLabelComponent] },
    template: `<iv-tree-item><iv-tree-item-label>Products</iv-tree-item-label></iv-tree-item>`,
  }),
};
