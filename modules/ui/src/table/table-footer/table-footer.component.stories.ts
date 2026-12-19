import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_COMPONENTS, IvTableFooterComponent } from '../index';

const meta: Meta<IvTableFooterComponent> = {
  title: 'UI/Table/IvTableFooter',
  component: IvTableFooterComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTableFooterComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS] },
    template: `<iv-table><iv-table-footer>3 records total</iv-table-footer></iv-table>`,
  }),
};
