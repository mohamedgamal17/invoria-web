import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_COMPONENTS, IvTableRowComponent } from '../index';

const meta: Meta<IvTableRowComponent> = {
  title: 'UI/Table/IvTableRow',
  component: IvTableRowComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTableRowComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS] },
    template: `<iv-table><iv-table-body><iv-table-row [selected]="true"><iv-table-cell>Selected Row</iv-table-cell></iv-table-row></iv-table-body></iv-table>`,
  }),
};
