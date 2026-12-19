import type { Meta, StoryObj } from '@storybook/angular';
import { IV_MENU_COMPONENTS, IvMenuGroupComponent } from '../index';

const meta: Meta<IvMenuGroupComponent> = {
  title: 'UI/Menu/IvMenuGroup',
  component: IvMenuGroupComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvMenuGroupComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_MENU_COMPONENTS] },
    template: `
      <iv-menu-group>
        <iv-menu-label>Actions</iv-menu-label>
        <iv-menu-item>View</iv-menu-item>
        <iv-menu-item>Edit</iv-menu-item>
      </iv-menu-group>
    `,
  }),
};
