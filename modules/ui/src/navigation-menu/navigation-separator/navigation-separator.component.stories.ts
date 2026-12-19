import type { Meta, StoryObj } from '@storybook/angular';
import { IvNavigationMenuComponent } from '../navigation-menu';
import { IvNavigationSeparatorComponent } from './navigation-separator.component';

const meta: Meta<IvNavigationSeparatorComponent> = {
  title: 'UI/NavigationMenu/Separator',
  component: IvNavigationSeparatorComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvNavigationSeparatorComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvNavigationMenuComponent, IvNavigationSeparatorComponent] },
    template: `<iv-navigation-menu><iv-navigation-separator /></iv-navigation-menu>`,
  }),
};
