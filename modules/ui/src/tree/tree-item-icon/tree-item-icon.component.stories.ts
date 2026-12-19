import type { Meta, StoryObj } from '@storybook/angular';
import { IvTreeItemComponent } from '../tree-item';
import { IvTreeItemIconComponent } from './tree-item-icon.component';

const meta: Meta<IvTreeItemIconComponent> = {
  title: 'UI/Tree/ItemIcon',
  component: IvTreeItemIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTreeItemIconComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTreeItemComponent, IvTreeItemIconComponent] },
    template: `<iv-tree-item><iv-tree-item-icon>▸</iv-tree-item-icon>Folder</iv-tree-item>`,
  }),
};
