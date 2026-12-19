import type { Meta, StoryObj } from '@storybook/angular';
import { IV_MENU_COMPONENTS, IvMenuLabelComponent } from '../index';

const meta: Meta<IvMenuLabelComponent> = {
  title: 'UI/Menu/IvMenuLabel',
  component: IvMenuLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvMenuLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_MENU_COMPONENTS] },
    template: `<iv-menu-label>Section Label</iv-menu-label>`,
  }),
};
