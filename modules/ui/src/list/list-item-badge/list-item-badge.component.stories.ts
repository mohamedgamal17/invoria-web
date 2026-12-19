import type { Meta, StoryObj } from '@storybook/angular';
import { IvListItemComponent } from '../list-item';
import { IvListItemBadgeComponent } from './list-item-badge.component';

const meta: Meta<IvListItemBadgeComponent> = {
  title: 'UI/List/ItemBadge',
  component: IvListItemBadgeComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvListItemBadgeComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvListItemComponent, IvListItemBadgeComponent] },
    template: `<iv-list-item>Inbox<iv-list-item-badge>4</iv-list-item-badge></iv-list-item>`,
  }),
};
