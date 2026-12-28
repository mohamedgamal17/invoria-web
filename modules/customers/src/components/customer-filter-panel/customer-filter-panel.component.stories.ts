import type { Meta, StoryObj } from '@storybook/angular';
import { CustomerFilterPanelComponent } from './customer-filter-panel.component';

const meta: Meta<CustomerFilterPanelComponent> = {
  title: 'Customers/CustomerFilterPanel',
  component: CustomerFilterPanelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<CustomerFilterPanelComponent>;

export const Default: Story = {
  args: {
    name: '',
    loading: false,
  },
};

export const WithValue: Story = {
  args: {
    name: 'Cairo Modern Retail',
    loading: false,
  },
};

export const LoadingState: Story = {
  args: {
    name: 'Acme',
    loading: true,
  },
};
