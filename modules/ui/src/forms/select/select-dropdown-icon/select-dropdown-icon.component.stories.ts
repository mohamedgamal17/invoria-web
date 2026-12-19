import type { Meta, StoryObj } from '@storybook/angular';
import { IvSelectComponent } from '../select';
import { IvSelectDropdownIconComponent } from './select-dropdown-icon.component';

const meta: Meta<IvSelectDropdownIconComponent> = {
  title: 'UI/Select/DropdownIcon',
  component: IvSelectDropdownIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvSelectDropdownIconComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvSelectComponent, IvSelectDropdownIconComponent] },
    template: `<iv-select><iv-select-dropdown-icon>▾</iv-select-dropdown-icon></iv-select>`,
  }),
};
