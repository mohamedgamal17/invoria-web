import { provideRouter } from '@angular/router';
import { applicationConfig, type Meta, type StoryObj } from '@storybook/angular';
import { Home, LucideAngularModule } from 'lucide-angular';
import { IV_BREADCRUMB_COMPONENTS, IvBreadcrumbComponent } from '../index';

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
    separator: 'chevron',
    maxItems: null,
  },
};

export default meta;
type Story = StoryObj<IvBreadcrumbComponent>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, homeIcon: Home },
    moduleMetadata: { imports: [...IV_BREADCRUMB_COMPONENTS, LucideAngularModule] },
    template: `
      <iv-breadcrumb [separator]="separator" [maxItems]="maxItems">
        <iv-breadcrumb-item routerLink="/"><lucide-icon [img]="homeIcon" [size]="14" /> Home</iv-breadcrumb-item>
        <iv-breadcrumb-item routerLink="/catalog">Catalog</iv-breadcrumb-item>
        <iv-breadcrumb-item routerLink="/products">Products</iv-breadcrumb-item>
        <iv-breadcrumb-item>Wireless Keyboard</iv-breadcrumb-item>
      </iv-breadcrumb>
    `,
  }),
};

export const SlashAndCollapsed: Story = {
  args: {
    separator: 'slash',
    maxItems: 3,
  },
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [...IV_BREADCRUMB_COMPONENTS] },
    template: `
      <iv-breadcrumb [separator]="separator" [maxItems]="maxItems">
        <iv-breadcrumb-item routerLink="/sales">Sales</iv-breadcrumb-item>
        <iv-breadcrumb-item routerLink="/orders">Orders</iv-breadcrumb-item>
        <iv-breadcrumb-item routerLink="/orders/2026">2026</iv-breadcrumb-item>
        <iv-breadcrumb-item>ORD-2048</iv-breadcrumb-item>
      </iv-breadcrumb>
    `,
  }),
};
