import type { Meta, StoryObj } from '@storybook/angular';
import { IvTreeItemComponent } from '../tree-item';
import { IvTreeItemBadgeComponent } from './tree-item-badge.component';

const meta: Meta<IvTreeItemBadgeComponent> = {
  title: 'UI/Tree/ItemBadge',
  component: IvTreeItemBadgeComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTreeItemBadgeComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTreeItemComponent, IvTreeItemBadgeComponent] },
    template: `<iv-tree-item>Orders<iv-tree-item-badge>12</iv-tree-item-badge></iv-tree-item>`,
  }),
};
