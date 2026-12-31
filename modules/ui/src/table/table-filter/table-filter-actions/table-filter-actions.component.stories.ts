import type { Meta, StoryObj } from '@storybook/angular';
import { IV_BUTTON_COMPONENTS } from '../../../button';
import { IV_TABLE_FILTER_COMPONENTS, IvTableFilterActionsComponent } from '../index';

const meta: Meta<IvTableFilterActionsComponent> = {
  title: 'UI/Composites/Table/TableFilter/IvTableFilterActions',
  component: IvTableFilterActionsComponent,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<IvTableFilterActionsComponent> = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_FILTER_COMPONENTS, ...IV_BUTTON_COMPONENTS] },
    template: `<iv-table-filter variant="surface"><iv-table-filter-actions><iv-button size="sm"><iv-button-label>Apply</iv-button-label></iv-button></iv-table-filter-actions></iv-table-filter>`,
  }),
};
