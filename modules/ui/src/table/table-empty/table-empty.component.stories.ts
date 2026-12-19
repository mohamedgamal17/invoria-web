import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_COMPONENTS, IvTableEmptyComponent } from '../index';

const meta: Meta<IvTableEmptyComponent> = {
  title: 'UI/Table/IvTableEmpty',
  component: IvTableEmptyComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTableEmptyComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS] },
    template: `<iv-table><iv-table-empty>No records found.</iv-table-empty></iv-table>`,
  }),
};
