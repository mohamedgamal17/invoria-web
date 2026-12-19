import type { Meta, StoryObj } from '@storybook/angular';
import { IvNavigationItemComponent } from '../navigation-item';
import { IvNavigationItemIconComponent } from './navigation-item-icon.component';

const meta: Meta<IvNavigationItemIconComponent> = {
  title: 'UI/NavigationMenu/ItemIcon',
  component: IvNavigationItemIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvNavigationItemIconComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvNavigationItemComponent, IvNavigationItemIconComponent] },
    template: `<iv-navigation-item><iv-navigation-item-icon>•</iv-navigation-item-icon>Home</iv-navigation-item>`,
  }),
};
