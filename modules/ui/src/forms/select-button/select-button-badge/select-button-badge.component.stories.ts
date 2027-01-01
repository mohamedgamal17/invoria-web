import type { Meta, StoryObj } from '@storybook/angular';
import { IvSelectButtonBadgeComponent } from './select-button-badge.component';

const meta: Meta<IvSelectButtonBadgeComponent> = {
  title: 'UI/Forms/IvSelectButtonBadge',
  component: IvSelectButtonBadgeComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvSelectButtonBadgeComponent>;

export const Default: Story = {
  render: () => ({
    template: `<iv-select-button-badge>12</iv-select-button-badge>`,
  }),
};
