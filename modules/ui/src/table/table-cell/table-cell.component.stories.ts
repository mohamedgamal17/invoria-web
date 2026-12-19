import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_COMPONENTS, IvTableCellComponent } from '../index';

const meta: Meta<IvTableCellComponent> = {
  title: 'UI/Table/IvTableCell',
  component: IvTableCellComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTableCellComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS] },
    template: `<iv-table><iv-table-body><iv-table-row><iv-table-cell align="right">120.00</iv-table-cell></iv-table-row></iv-table-body></iv-table>`,
  }),
};
