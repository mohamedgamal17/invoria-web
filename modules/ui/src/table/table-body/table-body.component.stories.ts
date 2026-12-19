import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_COMPONENTS, IvTableBodyComponent } from '../index';

const meta: Meta<IvTableBodyComponent> = {
  title: 'UI/Table/IvTableBody',
  component: IvTableBodyComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTableBodyComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS] },
    template: `<iv-table><iv-table-body><iv-table-row><iv-table-cell>Acme</iv-table-cell></iv-table-row></iv-table-body></iv-table>`,
  }),
};
