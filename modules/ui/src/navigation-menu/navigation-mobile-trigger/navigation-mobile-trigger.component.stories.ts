import type { Meta, StoryObj } from '@storybook/angular';
import { IvNavigationMenuComponent } from '../navigation-menu';
import { IvNavigationMobileTriggerComponent } from './navigation-mobile-trigger.component';

const meta: Meta<IvNavigationMobileTriggerComponent> = {
  title: 'UI/NavigationMenu/MobileTrigger',
  component: IvNavigationMobileTriggerComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvNavigationMobileTriggerComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvNavigationMenuComponent, IvNavigationMobileTriggerComponent] },
    template: `<iv-navigation-menu><iv-navigation-mobile-trigger>Menu</iv-navigation-mobile-trigger></iv-navigation-menu>`,
  }),
};
