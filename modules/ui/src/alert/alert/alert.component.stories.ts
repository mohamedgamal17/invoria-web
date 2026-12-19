import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_ALERT_COMPONENTS, IvAlertComponent } from '../index';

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
    closable: { control: 'boolean' },
  },
  args: {
    severity: 'info',
    variant: 'subtle',
    closable: false,
  },
};

export default meta;
type Story = StoryObj<IvAlertComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [...IV_ALERT_COMPONENTS] },
    template: `
      <iv-alert [severity]="severity" [variant]="variant" [closable]="closable">
        <iv-alert-title>Heads up</iv-alert-title>
        <iv-alert-description>
          Inventory levels sync automatically once the order is confirmed.
        </iv-alert-description>
      </iv-alert>
    `,
  }),
};

export const Severities: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_ALERT_COMPONENTS] },
    template: `
      <div class="flex flex-col gap-3 max-w-xl">
        <iv-alert severity="info">
          <iv-alert-title>Information</iv-alert-title>
          <iv-alert-description>Your draft has been saved locally.</iv-alert-description>
        </iv-alert>
        <iv-alert severity="success">Payment recorded successfully.</iv-alert>
        <iv-alert severity="warning">
          <iv-alert-title>Warning</iv-alert-title>
          <iv-alert-description>Immediate payment must equal the full order total.</iv-alert-description>
        </iv-alert>
        <iv-alert severity="danger" [closable]="true">
          <iv-alert-title>Validation Error</iv-alert-title>
          <iv-alert-description>Product name is required.</iv-alert-description>
        </iv-alert>
        <iv-alert severity="neutral">No filters are currently active.</iv-alert>
      </div>
    `,
  }),
};

export const VariantsWithActions: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [...IV_ALERT_COMPONENTS, IvButtonComponent],
    },
    template: `
      <div class="flex flex-col gap-3 max-w-xl">
        <iv-alert severity="danger" variant="outlined">
          <iv-alert-title>Sync Failed</iv-alert-title>
          <iv-alert-description>Unable to reach the warehouse service.</iv-alert-description>
          <iv-alert-actions>
            <iv-button size="xs" variant="primary">Retry</iv-button>
          </iv-alert-actions>
        </iv-alert>
        <iv-alert severity="success" variant="solid">
          <iv-alert-title>Order Completed</iv-alert-title>
          <iv-alert-description>Invoice #INV-4092 was generated.</iv-alert-description>
        </iv-alert>
      </div>
    `,
  }),
};
