import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import {
  IvSelectButtonBadgeComponent,
  IvSelectButtonComponent,
  IvSelectButtonIconComponent,
  IvSelectButtonItemComponent,
  IvSelectButtonLabelComponent,
} from '../index';

const meta: Meta<IvSelectButtonComponent> = {
  title: 'UI/Forms/IvSelectButton',
  component: IvSelectButtonComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        IvSelectButtonItemComponent,
        IvSelectButtonIconComponent,
        IvSelectButtonLabelComponent,
        IvSelectButtonBadgeComponent,
      ],
    }),
  ],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['segmented', 'pills', 'outline'],
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
    },
    multiple: { control: 'boolean' },
    allowEmpty: { control: 'boolean' },
    wrap: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    variant: 'segmented',
    size: 'sm',
    orientation: 'horizontal',
    multiple: false,
    allowEmpty: false,
    wrap: true,
    fullWidth: false,
    disabled: false,
    value: null,
  },
};

export default meta;
type Story = StoryObj<IvSelectButtonComponent>;

export const Segmented: Story = {
  render: (args) => ({
    props: args,
    template: `
      <iv-select-button
        [variant]="variant"
        [size]="size"
        [orientation]="orientation"
        [multiple]="multiple"
        [allowEmpty]="allowEmpty"
        [wrap]="wrap"
        [fullWidth]="fullWidth"
        [disabled]="disabled"
        [(value)]="value"
        ariaLabel="Payment status"
      >
        <iv-select-button-item [value]="null">
          <iv-select-button-label>All</iv-select-button-label>
        </iv-select-button-item>
        <iv-select-button-item value="unpaid">
          <iv-select-button-label>Unpaid</iv-select-button-label>
        </iv-select-button-item>
        <iv-select-button-item value="partial">
          <iv-select-button-label>Partial</iv-select-button-label>
        </iv-select-button-item>
        <iv-select-button-item value="paid">
          <iv-select-button-label>Paid</iv-select-button-label>
        </iv-select-button-item>
      </iv-select-button>
    `,
  }),
};

export const PillsWithBadges: Story = {
  args: {
    variant: 'pills',
    wrap: true,
    value: 'processing',
  },
  render: (args) => ({
    props: args,
    template: `
      <iv-select-button
        [variant]="variant"
        [size]="size"
        [wrap]="wrap"
        [allowEmpty]="allowEmpty"
        [(value)]="value"
        ariaLabel="Order status"
      >
        <iv-select-button-item [value]="null">
          <iv-select-button-label>All</iv-select-button-label>
          <iv-select-button-badge>24</iv-select-button-badge>
        </iv-select-button-item>
        <iv-select-button-item value="pending">
          <iv-select-button-label>Pending</iv-select-button-label>
          <iv-select-button-badge>6</iv-select-button-badge>
        </iv-select-button-item>
        <iv-select-button-item value="processing">
          <iv-select-button-label>Processing</iv-select-button-label>
          <iv-select-button-badge>8</iv-select-button-badge>
        </iv-select-button-item>
        <iv-select-button-item value="completed">
          <iv-select-button-label>Completed</iv-select-button-label>
          <iv-select-button-badge>10</iv-select-button-badge>
        </iv-select-button-item>
      </iv-select-button>
    `,
  }),
};

export const OutlineMultiple: Story = {
  args: {
    variant: 'outline',
    multiple: true,
    value: ['immediate'],
  },
  render: (args) => ({
    props: args,
    template: `
      <iv-select-button
        [variant]="variant"
        [size]="size"
        [multiple]="multiple"
        [(value)]="value"
        ariaLabel="Payment type"
      >
        <iv-select-button-item value="immediate">Immediate</iv-select-button-item>
        <iv-select-button-item value="debt">Debt</iv-select-button-item>
        <iv-select-button-item value="cheque">Cheque</iv-select-button-item>
      </iv-select-button>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: 'paid',
  },
  render: (args) => ({
    props: args,
    template: `
      <iv-select-button [variant]="variant" [disabled]="disabled" [(value)]="value" ariaLabel="Disabled">
        <iv-select-button-item [value]="null">All</iv-select-button-item>
        <iv-select-button-item value="unpaid">Unpaid</iv-select-button-item>
        <iv-select-button-item value="paid">Paid</iv-select-button-item>
      </iv-select-button>
    `,
  }),
};

export const ManyOptions: Story = {
  args: {
    variant: 'outline',
    wrap: true,
    fullWidth: false,
    value: 'processing',
  },
  render: (args) => ({
    props: {
      ...args,
      categories: [
        { value: 'all', label: 'All Categories', count: 142 },
        { value: 'pending', label: 'Pending Review', count: 18 },
        { value: 'processing', label: 'Processing', count: 24 },
        { value: 'packed', label: 'Packed', count: 11 },
        { value: 'shipped', label: 'Shipped', count: 32 },
        { value: 'in-transit', label: 'In Transit', count: 15 },
        { value: 'out-for-delivery', label: 'Out for Delivery', count: 6 },
        { value: 'delivered', label: 'Delivered', count: 21 },
        { value: 'on-hold', label: 'On Hold', count: 4 },
        { value: 'awaiting-payment', label: 'Awaiting Payment', count: 7 },
        { value: 'partially-paid', label: 'Partially Paid', count: 3 },
        { value: 'refunded', label: 'Refunded', count: 2 },
        { value: 'returned', label: 'Returned', count: 5 },
        { value: 'cancelled', label: 'Cancelled', count: 9 },
        { value: 'archived', label: 'Archived Orders', count: 16 },
        { value: 'disputed', label: 'Disputed Claims', count: 1 },
      ],
    },
    template: `
      <div style="max-width: 560px;">
        <iv-select-button
          [variant]="variant"
          [size]="size"
          [orientation]="orientation"
          [multiple]="multiple"
          [allowEmpty]="allowEmpty"
          [wrap]="wrap"
          [fullWidth]="fullWidth"
          [disabled]="disabled"
          [(value)]="value"
          ariaLabel="Order statuses"
        >
          @for (category of categories; track category.value) {
            <iv-select-button-item [value]="category.value">
              <iv-select-button-label>{{ category.label }}</iv-select-button-label>
              <iv-select-button-badge>{{ category.count }}</iv-select-button-badge>
            </iv-select-button-item>
          }
        </iv-select-button>
      </div>
    `,
  }),
};
