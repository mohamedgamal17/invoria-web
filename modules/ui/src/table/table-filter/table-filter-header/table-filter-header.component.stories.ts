import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_FILTER_COMPONENTS, IvTableFilterHeaderComponent } from '../index';

const meta: Meta<IvTableFilterHeaderComponent> = {
  title: 'UI/Composites/Table/TableFilter/IvTableFilterHeader',
  component: IvTableFilterHeaderComponent,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<IvTableFilterHeaderComponent> = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_FILTER_COMPONENTS] },
    template: `<iv-table-filter variant="surface"><iv-table-filter-header>Filters</iv-table-filter-header></iv-table-filter>`,
  }),
};
