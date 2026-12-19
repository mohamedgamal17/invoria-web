import type { Meta, StoryObj } from '@storybook/angular';
import { IvListItemComponent } from '../list-item';
import { IvListItemIconComponent } from './list-item-icon.component';

const meta: Meta<IvListItemIconComponent> = {
  title: 'UI/List/ItemIcon',
  component: IvListItemIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvListItemIconComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvListItemComponent, IvListItemIconComponent] },
    template: `<iv-list-item><iv-list-item-icon>•</iv-list-item-icon>List Item</iv-list-item>`,
  }),
};
