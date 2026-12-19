import type { Meta, StoryObj } from '@storybook/angular';
import { IV_MENU_COMPONENTS, IvMenuSeparatorComponent } from '../index';

const meta: Meta<IvMenuSeparatorComponent> = {
  title: 'UI/Menu/IvMenuSeparator',
  component: IvMenuSeparatorComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvMenuSeparatorComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_MENU_COMPONENTS] },
    template: `<iv-menu-separator />`,
  }),
};
