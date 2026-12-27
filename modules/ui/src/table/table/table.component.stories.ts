import type { Meta, StoryObj } from '@storybook/angular';
import { IvPaginatorComponent } from '../../paginator';
import { IvTagComponent } from '../../tag';
import { IV_TABLE_COMPONENTS, IvTableComponent } from '../index';

const meta: Meta<IvTableComponent> = {
  title: 'UI/Table',
  component: IvTableComponent,
  tags: ['autodocs'],
  args: {
    density: 'default',
    striped: false,
    hoverable: true,
    bordered: true,
    stickyHeader: false,
    loading: false,
  },
};

export default meta;
type Story = StoryObj<IvTableComponent>;

const SAMPLE_ORDERS = [
  { id: 'ORD-101', customer: 'Acme Corp', status: 'Paid', tone: 'success', total: '1,240.00' },
  { id: 'ORD-102', customer: 'Northwind', status: 'Pending', tone: 'warning', total: '890.50' },
  { id: 'ORD-103', customer: 'Globex', status: 'Cancelled', tone: 'danger', total: '410.00' },
];

export const Default: Story = {
  render: (args) => ({
    props: { ...args, rows: SAMPLE_ORDERS },
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS, IvTagComponent, IvPaginatorComponent] },
    template: `
      <iv-table
        [density]="density"
        [striped]="striped"
        [hoverable]="hoverable"
        [bordered]="bordered"
        [stickyHeader]="stickyHeader"
        [loading]="loading"
      >
        <iv-table-caption>Recent Orders</iv-table-caption>
        <iv-table-header>
          <iv-table-row>
            <iv-table-head [sortable]="true">Order</iv-table-head>
            <iv-table-head [sortable]="true">Customer</iv-table-head>
            <iv-table-head>Status</iv-table-head>
            <iv-table-head align="right">Total</iv-table-head>
          </iv-table-row>
        </iv-table-header>
        <iv-table-body>
          @for (row of rows; track row.id) {
            <iv-table-row [clickable]="true">
              <iv-table-cell>{{ row.id }}</iv-table-cell>
              <iv-table-cell>{{ row.customer }}</iv-table-cell>
              <iv-table-cell><iv-tag [tone]="row.tone" size="xs">{{ row.status }}</iv-tag></iv-table-cell>
              <iv-table-cell align="right">{{ row.total }}</iv-table-cell>
            </iv-table-row>
          }
        </iv-table-body>
        <iv-table-footer>
          <iv-paginator [rows]="25" [totalRecords]="3" />
        </iv-table-footer>
      </iv-table>
    `,
  }),
};

export const StripedAndBordered: Story = {
  args: {
    striped: true,
    bordered: true,
    hoverable: true,
  },
  render: Default.render,
};

export const Empty: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS] },
    template: `
      <iv-table>
        <iv-table-header>
          <iv-table-row>
            <iv-table-head>Order</iv-table-head>
            <iv-table-head>Customer</iv-table-head>
            <iv-table-head align="right">Total</iv-table-head>
          </iv-table-row>
        </iv-table-header>
        <iv-table-empty>No orders found for the current filter.</iv-table-empty>
      </iv-table>
    `,
  }),
};
