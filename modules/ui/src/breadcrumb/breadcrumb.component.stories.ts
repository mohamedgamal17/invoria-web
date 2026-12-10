import { provideRouter } from '@angular/router';
import { applicationConfig, type Meta, type StoryObj } from '@storybook/angular';
import { Home } from 'lucide-angular';
import { IvBreadcrumbComponent } from './breadcrumb.component';

const meta: Meta<IvBreadcrumbComponent> = {
  title: 'UI/Breadcrumb',
  component: IvBreadcrumbComponent,
  tags: ['autodocs'],
  decorators: [
    applicationConfig({
      providers: [provideRouter([])],
    }),
  ],
  argTypes: {
    separator: {
      control: { type: 'select' },
      options: ['chevron', 'slash'],
    },
    maxItems: { control: 'number' },
  },
  args: {
    home: { label: 'Home', routerLink: ['/'], icon: Home },
    items: [
      { label: 'Catalog', routerLink: ['/catalog'] },
      { label: 'Products', routerLink: ['/products'] },
      { label: 'Wireless Keyboard' },
    ],
    separator: 'chevron',
    maxItems: null,
  },
};

export default meta;
type Story = StoryObj<IvBreadcrumbComponent>;

export const Default: Story = {};

export const SlashAndCollapsed: Story = {
  args: {
    separator: 'slash',
    maxItems: 3,
    items: [
      { label: 'Sales', routerLink: ['/sales'] },
      { label: 'Orders', routerLink: ['/orders'] },
      { label: '2026', routerLink: ['/orders/2026'] },
      { label: 'ORD-2048' },
    ],
  },
};
