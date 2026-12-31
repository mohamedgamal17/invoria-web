import type { Meta, StoryObj } from '@storybook/angular';
import { CustomerSummaryDrawerComponent } from './customer-summary-drawer.component';
import type { Customer } from '../../models/customer.entity';

const sampleCustomer: Customer = {
  id: 'cust_101',
  name: 'Cairo Modern Retail Co.',
  createdAt: '2026-01-15T09:00:00Z',
  createdBy: 'admin',
  lastModifiedAt: '2026-11-12T16:00:00Z',
  lastModifiedBy: 'manager',
};

const minimalCustomer: Customer = {
  id: 'cust_102',
  name: 'Alexandria Hypermarket S.A.E',
  createdAt: '2026-03-20T14:00:00Z',
};

const meta: Meta<CustomerSummaryDrawerComponent> = {
  title: 'Customers/CustomerSummaryDrawer',
  component: CustomerSummaryDrawerComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<CustomerSummaryDrawerComponent>;

export const Default: Story = {
  args: {
    visible: true,
    customer: sampleCustomer,
  },
};

export const MinimalInfo: Story = {
  args: {
    visible: true,
    customer: minimalCustomer,
  },
};

export const Closed: Story = {
  args: {
    visible: false,
    customer: sampleCustomer,
  },
};
