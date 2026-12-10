import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { Download, Plus, ShoppingCart, Users } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { PageHeaderComponent } from './page-header.component';

const meta: Meta<PageHeaderComponent> = {
  title: 'UI/PageHeader',
  component: PageHeaderComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [IvButtonComponent],
    }),
  ],
};

export default meta;
type Story = StoryObj<PageHeaderComponent>;

export const Default: Story = {
  args: {
    title: 'Customer Directory',
    description: 'Manage registered clients, credit lines, and contact info',
    eyebrow: 'Operations',
    eyebrowIcon: Users,
  },
};

export const WithActions: Story = {
  args: {
    title: 'Orders Management',
    description: 'Track, fulfill, and review customer purchase orders',
    eyebrow: 'Sales',
    eyebrowIcon: ShoppingCart,
  },
  render: (args) => ({
    props: {
      ...args,
      downloadIcon: Download,
      plusIcon: Plus,
    },
    template: `
      <app-page-header
        [title]="title"
        [description]="description"
        [eyebrow]="eyebrow"
        [eyebrowIcon]="eyebrowIcon"
      >
        <iv-button variant="secondary" appearance="outline" [icon]="downloadIcon" text="Export" />
        <iv-button variant="primary" appearance="solid" [icon]="plusIcon" text="New Order" />
      </app-page-header>
    `,
  }),
};
