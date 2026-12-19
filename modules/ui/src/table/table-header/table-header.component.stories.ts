import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_COMPONENTS, IvTableHeaderComponent } from '../index';

const meta: Meta<IvTableHeaderComponent> = {
  title: 'UI/Table/IvTableHeader',
  component: IvTableHeaderComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTableHeaderComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS] },
    template: `<iv-table><iv-table-header><iv-table-row><iv-table-head>Name</iv-table-head></iv-table-row></iv-table-header></iv-table>`,
  }),
};
