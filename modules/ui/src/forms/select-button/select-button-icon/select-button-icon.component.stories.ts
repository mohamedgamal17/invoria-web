import type { Meta, StoryObj } from '@storybook/angular';
import { IvSelectButtonIconComponent } from './select-button-icon.component';

const meta: Meta<IvSelectButtonIconComponent> = {
  title: 'UI/Forms/IvSelectButtonIcon',
  component: IvSelectButtonIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvSelectButtonIconComponent>;

export const Default: Story = {
  render: () => ({
    template: `<iv-select-button-icon><i class="pi pi-check" aria-hidden="true"></i></iv-select-button-icon>`,
  }),
};
