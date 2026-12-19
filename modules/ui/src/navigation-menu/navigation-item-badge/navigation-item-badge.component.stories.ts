import type { Meta, StoryObj } from '@storybook/angular';
import { IvNavigationItemComponent } from '../navigation-item';
import { IvNavigationItemBadgeComponent } from './navigation-item-badge.component';

const meta: Meta<IvNavigationItemBadgeComponent> = {
  title: 'UI/NavigationMenu/ItemBadge',
  component: IvNavigationItemBadgeComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvNavigationItemBadgeComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvNavigationItemComponent, IvNavigationItemBadgeComponent] },
    template: `<iv-navigation-item>Alerts<iv-navigation-item-badge>3</iv-navigation-item-badge></iv-navigation-item>`,
  }),
};
