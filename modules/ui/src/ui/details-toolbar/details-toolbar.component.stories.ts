import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { Pencil, Trash2 } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { DetailsToolbarComponent } from './details-toolbar.component';

const meta: Meta<DetailsToolbarComponent> = {
  title: 'UI/DetailsToolbar',
  component: DetailsToolbarComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [IvButtonComponent],
    }),
  ],
};

export default meta;
type Story = StoryObj<DetailsToolbarComponent>;

export const WithTitleAndDescription: Story = {
  args: {
    title: 'Customer Details',
    description: 'View customer profile, orders history, and balances',
    backLabel: 'Back to Customers',
  },
};

export const WithActions: Story = {
  args: {
    title: 'Order #ORD-2026-089',
    description: 'Submitted on 12 Nov 2026',
    backLabel: 'Back to Orders',
  },
  render: (args) => ({
    props: {
      ...args,
      editIcon: Pencil,
      deleteIcon: Trash2,
    },
    template: `
      <app-details-toolbar
        [title]="title"
        [description]="description"
        [backLabel]="backLabel"
      >
        <iv-button variant="secondary" appearance="outline" size="sm" [icon]="editIcon" text="Edit" />
        <iv-button variant="primary" appearance="solid" size="sm" [icon]="deleteIcon" text="Delete" />
      </app-details-toolbar>
    `,
  }),
};

export const MinimalBackOnly: Story = {
  args: {
    title: '',
    description: '',
    backLabel: 'Back',
  },
};
