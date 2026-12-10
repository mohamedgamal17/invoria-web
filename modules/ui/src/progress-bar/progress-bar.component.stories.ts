import type { Meta, StoryObj } from '@storybook/angular';
import { IvProgressBarComponent } from './progress-bar.component';

const meta: Meta<IvProgressBarComponent> = {
  title: 'UI/ProgressBar',
  component: IvProgressBarComponent,
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: { type: 'select' },
      options: ['primary', 'success', 'warning', 'danger'],
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md'],
    },
    value: { control: { type: 'range', min: 0, max: 100 } },
    indeterminate: { control: 'boolean' },
    showValue: { control: 'boolean' },
  },
  args: {
    value: 65,
    max: 100,
    tone: 'primary',
    size: 'sm',
    indeterminate: false,
    showValue: true,
  },
};

export default meta;
type Story = StoryObj<IvProgressBarComponent>;

export const Default: Story = {};

export const TonesAndIndeterminate: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-4 max-w-md">
        <iv-progress-bar [value]="35" tone="primary" size="xs" [showValue]="true" />
        <iv-progress-bar [value]="100" tone="success" size="sm" [showValue]="true" />
        <iv-progress-bar [value]="72" tone="warning" size="md" [showValue]="true" />
        <iv-progress-bar [value]="20" tone="danger" size="sm" [showValue]="true" />
        <iv-progress-bar [indeterminate]="true" tone="primary" size="sm" ariaLabel="Syncing inventory" />
      </div>
    `,
  }),
};
