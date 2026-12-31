import type { Meta, StoryObj } from '@storybook/angular';
import type { Product } from '../../models/product.entity';
import { ProductSummaryDrawerComponent } from './product-summary-drawer.component';

const inStockProduct: Product = {
  id: 'prd_1',
  name: 'Wireless Ergonomic Mouse',
  price: 650,
  stock: { actualQuantity: 45, reservedQuantity: 5 },
  createdAt: '2026-03-01T10:00:00Z',
  createdBy: 'admin',
  lastModifiedAt: '2026-10-15T11:00:00Z',
  lastModifiedBy: 'catalog-manager',
};

const meta: Meta<ProductSummaryDrawerComponent> = {
  title: 'Catalog/ProductSummaryDrawer',
  component: ProductSummaryDrawerComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ProductSummaryDrawerComponent>;

export const InStock: Story = {
  args: {
    visible: true,
    product: inStockProduct,
  },
};

export const FullyReserved: Story = {
  args: {
    visible: true,
    product: {
      ...inStockProduct,
      id: 'prd_2',
      name: 'Mechanical Gaming Keyboard RGB',
      price: 1850,
      stock: { actualQuantity: 6, reservedQuantity: 6 },
    },
  },
};

export const OutOfStock: Story = {
  args: {
    visible: true,
    product: {
      ...inStockProduct,
      id: 'prd_3',
      name: '4K UltraHD Webcam with Mic',
      price: 2400,
      stock: { actualQuantity: 0, reservedQuantity: 0 },
    },
  },
};

export const MinimalMetadata: Story = {
  args: {
    visible: true,
    product: {
      id: 'prd_4',
      name: 'USB-C Braided Cable 2m',
      price: 220,
      stock: { actualQuantity: 30, reservedQuantity: 2 },
      createdAt: '2026-07-01T09:15:00Z',
    },
  },
};
