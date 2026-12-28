import type { Meta, StoryObj } from '@storybook/angular';
import { NameFilterPanelComponent } from './name-filter-panel.component';

const meta: Meta<NameFilterPanelComponent> = {
  title: 'Management/NameFilterPanel',
  component: NameFilterPanelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<NameFilterPanelComponent>;

export const DefaultEmpty: Story = {
  args: {
    name: '',
    loading: false,
    label: 'Product name',
    inputId: 'product-name-filter',
  },
};

export const WithActiveValue: Story = {
  args: {
    name: 'Acme Logistics',
    loading: false,
    label: 'Search by name',
    inputId: 'name-filter',
  },
};

export const LoadingState: Story = {
  args: {
    name: 'Tech Supplies',
    loading: true,
    label: 'Supplier name',
    inputId: 'supplier-name-filter',
  },
};
