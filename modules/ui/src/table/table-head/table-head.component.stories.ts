import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_COMPONENTS, IvTableHeadComponent } from '../index';

const meta: Meta<IvTableHeadComponent> = {
  title: 'UI/Table/IvTableHead',
  component: IvTableHeadComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTableHeadComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS] },
    template: `<iv-table><iv-table-header><iv-table-row><iv-table-head [sortable]="true">Customer</iv-table-head></iv-table-row></iv-table-header></iv-table>`,
  }),
};
