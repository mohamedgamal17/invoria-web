import type { Meta, StoryObj } from '@storybook/angular';
import { IvPaginatorComponent } from '../paginator';
import { IvPaginatorSummaryComponent } from './paginator-summary.component';

const meta: Meta<IvPaginatorSummaryComponent> = {
  title: 'UI/Paginator/Summary',
  component: IvPaginatorSummaryComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvPaginatorSummaryComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvPaginatorComponent, IvPaginatorSummaryComponent] },
    template: `<iv-paginator [totalRecords]="120"><iv-paginator-summary>Showing 1–25 of 120</iv-paginator-summary></iv-paginator>`,
  }),
};
