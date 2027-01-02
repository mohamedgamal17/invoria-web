import type { Meta, StoryObj } from '@storybook/angular';
import { OrderFormComponent } from './order-form.component';
import type { Customer } from '@invoria/customers';
import type { Product } from '@invoria/catalog';
import type { OrderItem } from '@invoria/sales/orders/models/order.entity';
import { PaymentType } from '@invoria/sales/orders/models/order-payment.enums';

const sampleCustomers: Customer[] = [
  {
    id: 'cust_01',
    name: 'Cairo Medical Supplies',
    createdAt: '2026-01-01T00:00:00Z',
    createdBy: 'system',
    lastModifiedAt: '2026-01-01T00:00:00Z',
    lastModifiedBy: 'system',
  },
  {
    id: 'cust_02',
    name: 'Alexandria Care Clinic',
    createdAt: '2026-01-02T00:00:00Z',
    createdBy: 'system',
    lastModifiedAt: '2026-01-02T00:00:00Z',
    lastModifiedBy: 'system',
  },
];

const sampleProducts: Product[] = [
  {
    id: 'prd_01',
    name: 'Surgical Gloves (Box of 100)',
    price: 250,
    stock: { actualQuantity: 50, reservedQuantity: 0 },
    createdAt: '2026-01-01T00:00:00Z',
    createdBy: 'system',
    lastModifiedAt: '2026-01-01T00:00:00Z',
    lastModifiedBy: 'system',
  },
  {
    id: 'prd_02',
    name: 'Disposable Face Masks (Pack of 50)',
    price: 120,
    stock: { actualQuantity: 120, reservedQuantity: 10 },
    createdAt: '2026-01-01T00:00:00Z',
    createdBy: 'system',
    lastModifiedAt: '2026-01-01T00:00:00Z',
    lastModifiedBy: 'system',
  },
];

const sampleItems: OrderItem[] = [
  {
    id: 'item_01',
    productId: sampleProducts[0].id,
    product: sampleProducts[0],
    quantity: 4,
    price: sampleProducts[0].price,
  },
  {
    id: 'item_02',
    productId: sampleProducts[1].id,
    product: sampleProducts[1],
    quantity: 2,
    price: sampleProducts[1].price,
  },
];

const meta: Meta<OrderFormComponent> = {
  title: 'Sales/Orders/OrderForm',
  component: OrderFormComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<OrderFormComponent>;

export const CreateMode: Story = {
  args: {
    mode: 'create',
    orderNumber: 'ORD-2026-NEW',
    totalAmount: 0,
    saving: false,
    customers: sampleCustomers,
    isCustomerLoading: false,
    products: sampleProducts,
    isProductLoading: false,
    initialCustomer: null,
    initialPaymentType: PaymentType.Immediate,
    initialItems: [],
  },
};

export const EditMode: Story = {
  args: {
    mode: 'edit',
    orderNumber: 'ORD-2026-0101',
    totalAmount: 1240,
    saving: false,
    customers: sampleCustomers,
    isCustomerLoading: false,
    products: sampleProducts,
    isProductLoading: false,
    initialCustomer: sampleCustomers[0],
    initialPaymentType: PaymentType.Debt,
    initialItems: sampleItems,
  },
};

export const SavingState: Story = {
  args: {
    mode: 'create',
    orderNumber: 'ORD-2026-NEW',
    totalAmount: 1240,
    saving: true,
    customers: sampleCustomers,
    isCustomerLoading: false,
    products: sampleProducts,
    isProductLoading: false,
    initialCustomer: sampleCustomers[0],
    initialPaymentType: PaymentType.Immediate,
    initialItems: sampleItems,
  },
};
