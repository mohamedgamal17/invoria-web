import type { Meta, StoryObj } from '@storybook/angular';
import { IvTextInputComponent } from '../text-input';
import { IvInputSuffixComponent } from './input-suffix.component';

const meta: Meta<IvInputSuffixComponent> = {
  title: 'UI/Inputs/Suffix',
  component: IvInputSuffixComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvInputSuffixComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTextInputComponent, IvInputSuffixComponent] },
    template: `<iv-text-input placeholder="Weight"><iv-input-suffix>kg</iv-input-suffix></iv-text-input>`,
  }),
};
