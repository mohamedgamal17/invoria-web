import type { Meta, StoryObj } from '@storybook/angular';
import { IvNavigationItemComponent } from '../navigation-item';
import { IvNavigationItemLabelComponent } from './navigation-item-label.component';

const meta: Meta<IvNavigationItemLabelComponent> = {
  title: 'UI/NavigationMenu/ItemLabel',
  component: IvNavigationItemLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvNavigationItemLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvNavigationItemComponent, IvNavigationItemLabelComponent] },
    template: `<iv-navigation-item><iv-navigation-item-label>Overview</iv-navigation-item-label></iv-navigation-item>`,
  }),
};
