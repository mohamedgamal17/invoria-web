import type { Meta, StoryObj } from '@storybook/angular';
import { IV_MENU_COMPONENTS, IvMenuItemComponent } from '../index';

const meta: Meta<IvMenuItemComponent> = {
  title: 'UI/Menu/IvMenuItem',
  component: IvMenuItemComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvMenuItemComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_MENU_COMPONENTS] },
    template: `<iv-menu-item>Edit item</iv-menu-item>`,
  }),
};
