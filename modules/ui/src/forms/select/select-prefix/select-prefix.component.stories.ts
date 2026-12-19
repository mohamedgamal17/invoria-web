import type { Meta, StoryObj } from '@storybook/angular';
import { IvSelectComponent } from '../select';
import { IvSelectPrefixComponent } from './select-prefix.component';

const meta: Meta<IvSelectPrefixComponent> = {
  title: 'UI/Select/Prefix',
  component: IvSelectPrefixComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvSelectPrefixComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvSelectComponent, IvSelectPrefixComponent] },
    template: `<iv-select><iv-select-prefix>★</iv-select-prefix></iv-select>`,
  }),
};
