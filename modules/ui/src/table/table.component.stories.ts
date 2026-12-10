import type { Meta, StoryObj } from '@storybook/angular';
import { IvTagComponent } from '../tag';
import { IvTableComponent } from './table.component';
import type { IvTableColumn } from './table.types';

interface OrderRow {
  readonly id: string;
  readonly orderNumber: string;
  readonly customer: string;
  readonly total: number;
  readonly status: 'Completed' | 'Processing' | 'Cancelled';
}

const SAMPLE_ORDERS: readonly OrderRow[] = [
  { id: '1', orderNumber: 'ORD-1041', customer: 'Acme Retail', total: 1240, status: 'Completed' },
  { id: '2', orderNumber: 'ORD-1042', customer: 'Nile Traders', total: 890, status: 'Processing' },
  { id: '3', orderNumber: 'ORD-1043', customer: 'Cairo Mart', total: 310, status: 'Cancelled' },
  { id: '4', orderNumber: 'ORD-1044', customer: 'Delta Logistics', total: 2450, status: 'Completed' },
];

const SAMPLE_COLUMNS: readonly IvTableColumn<OrderRow>[] = [
  { key: 'orderNumber', header: 'Order #', sortable: true },
  { key: 'customer', header: 'Customer', sortable: true },
  { key: 'status', header: 'Status' },
  {
    key: 'total',
    header: 'Total',
    align: 'right',
    sortable: true,
    formatter: (row) => `${row.total.toFixed(2)}`,
  },
];

const meta: Meta<IvTableComponent<OrderRow>> = {
  title: 'UI/Table',
  component: IvTableComponent,
  tags: ['autodocs'],
  argTypes: {
    density: {
      control: { type: 'select' },
      options: ['compact', 'default', 'comfortable'],
    },
    selectionMode: {
      control: { type: 'select' },
      options: ['none', 'single', 'multiple'],
    },
    loading: { control: 'boolean' },
    striped: { control: 'boolean' },
    hoverable: { control: 'boolean' },
    bordered: { control: 'boolean' },
    paginator: { control: 'boolean' },
  },
  args: {
    rows: SAMPLE_ORDERS,
    columns: SAMPLE_COLUMNS,
    clientSort: true,
    density: 'default',
    selectionMode: 'none',
    loading: false,
    striped: false,
    hoverable: true,
    bordered: true,
    paginator: true,
    lazy: false,
    pageSize: 2,
    totalRecords: SAMPLE_ORDERS.length,
    pageSizeOptions: [2, 4, 10],
  },
};

export default meta;
type Story = StoryObj<IvTableComponent<OrderRow>>;

export const Default: Story = {};

export const CustomCellAndSelection: Story = {
  args: {
    selectionMode: 'multiple',
    paginator: false,
  },
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: [IvTagComponent],
    },
    template: `
      <iv-table
        [rows]="rows"
        [columns]="columns"
        [selectionMode]="selectionMode"
        [clientSort]="true"
      >
        <ng-template #cell let-row let-column="column" let-value="value">
          @if (column.key === 'status') {
            <iv-tag
              [value]="row.status"
              [tone]="row.status === 'Completed' ? 'success' : row.status === 'Processing' ? 'info' : 'danger'"
              size="xs"
            />
          } @else {
            {{ column.formatter ? column.formatter(row) : value }}
          }
        </ng-template>
      </iv-table>
    `,
  }),
};

export const LoadingState: Story = {
  args: {
    loading: true,
    loadingRows: 4,
    paginator: false,
  },
};

export const EmptyState: Story = {
  args: {
    rows: [],
    paginator: false,
    emptyMessage: 'No orders match the current criteria.',
  },
};
