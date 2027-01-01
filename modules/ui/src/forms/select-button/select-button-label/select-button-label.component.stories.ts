import type { Meta, StoryObj } from '@storybook/angular';
import { IvSelectButtonLabelComponent } from './select-button-label.component';

const meta: Meta<IvSelectButtonLabelComponent> = {
  title: 'UI/Forms/IvSelectButtonLabel',
  component: IvSelectButtonLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvSelectButtonLabelComponent>;

export const Default: Story = {
  render: () => ({
    template: `<iv-select-button-label>Option label</iv-select-button-label>`,
  }),
};
