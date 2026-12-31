import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_FILTER_COMPONENTS, IvTableFilterFieldsComponent } from '../index';

const meta: Meta<IvTableFilterFieldsComponent> = {
  title: 'UI/Composites/Table/TableFilter/IvTableFilterFields',
  component: IvTableFilterFieldsComponent,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<IvTableFilterFieldsComponent> = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_FILTER_COMPONENTS] },
    template: `<iv-table-filter variant="surface"><iv-table-filter-fields><span>Field slot</span></iv-table-filter-fields></iv-table-filter>`,
  }),
};
