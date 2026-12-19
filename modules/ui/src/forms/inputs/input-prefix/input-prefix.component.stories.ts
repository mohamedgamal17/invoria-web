import type { Meta, StoryObj } from '@storybook/angular';
import { IvTextInputComponent } from '../text-input';
import { IvInputPrefixComponent } from './input-prefix.component';

const meta: Meta<IvInputPrefixComponent> = {
  title: 'UI/Inputs/Prefix',
  component: IvInputPrefixComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvInputPrefixComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTextInputComponent, IvInputPrefixComponent] },
    template: `<iv-text-input placeholder="0.00"><iv-input-prefix>$</iv-input-prefix></iv-text-input>`,
  }),
};
