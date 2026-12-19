import type { Meta, StoryObj } from '@storybook/angular';
import { IvNavigationMenuComponent } from '../navigation-menu';
import { IvNavigationGroupComponent } from './navigation-group.component';

const meta: Meta<IvNavigationGroupComponent> = {
  title: 'UI/NavigationMenu/Group',
  component: IvNavigationGroupComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvNavigationGroupComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvNavigationMenuComponent, IvNavigationGroupComponent] },
    template: `<iv-navigation-menu><iv-navigation-group>Navigation group</iv-navigation-group></iv-navigation-menu>`,
  }),
};
