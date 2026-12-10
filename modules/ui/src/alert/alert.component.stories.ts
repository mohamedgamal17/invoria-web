import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../button';
import { IvAlertComponent } from './alert.component';

const meta: Meta<IvAlertComponent> = {
  title: 'UI/Alert',
  component: IvAlertComponent,
  tags: ['autodocs'],
  argTypes: {
    severity: {
      control: { type: 'select' },
      options: ['info', 'success', 'warning', 'danger', 'neutral'],
    },
    variant: {
      control: { type: 'select' },
      options: ['subtle', 'outlined', 'solid'],
    },
    showIcon: { control: 'boolean' },
    closable: { control: 'boolean' },
    title: { control: 'text' },
    message: { control: 'text' },
  },
  args: {
    severity: 'info',
    variant: 'subtle',
    title: 'Heads up',
    message: 'Inventory levels sync automatically once the order is confirmed.',
    showIcon: true,
    closable: false,
  },
};

export default meta;
type Story = StoryObj<IvAlertComponent>;

export const Default: Story = {};

export const Severities: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-3 max-w-xl">
        <iv-alert severity="info" title="Information" message="Your draft has been saved locally." />
        <iv-alert severity="success" title="Success" message="Payment recorded successfully." />
        <iv-alert severity="warning" title="Warning" message="Immediate payment must equal the full order total." />
        <iv-alert severity="danger" title="Validation Error" message="Product name is required." [closable]="true" />
        <iv-alert severity="neutral" message="No filters are currently active." />
      </div>
    `,
  }),
};

export const VariantsWithActions: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [IvButtonComponent],
    },
    template: `
      <div class="flex flex-col gap-3 max-w-xl">
        <iv-alert severity="danger" variant="outlined" title="Sync Failed">
          Unable to reach the warehouse service.
          <div ivAlertActions>
            <iv-button text="Retry" size="xs" variant="primary" />
          </div>
        </iv-alert>
        <iv-alert severity="success" variant="solid" title="Order Completed" message="Invoice #INV-4092 was generated." />
      </div>
    `,
  }),
};
