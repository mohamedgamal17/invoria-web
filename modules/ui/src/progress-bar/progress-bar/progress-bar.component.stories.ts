import type { Meta, StoryObj } from '@storybook/angular';
import { IvProgressBarComponent } from './progress-bar.component';
import { IvProgressBarValueComponent } from '../progress-bar-value';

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
  },
  args: {
    value: 65,
    max: 100,
    tone: 'primary',
    size: 'sm',
    indeterminate: false,
  },
};

export default meta;
type Story = StoryObj<IvProgressBarComponent>;

const valueImports = [IvProgressBarComponent, IvProgressBarValueComponent];

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: valueImports },
    template: `
      <iv-progress-bar
        [value]="value"
        [max]="max"
        [tone]="tone"
        [size]="size"
        [indeterminate]="indeterminate"
      >
        <iv-progress-bar-value>{{ value }}%</iv-progress-bar-value>
      </iv-progress-bar>
    `,
  }),
};

export const TonesAndIndeterminate: Story = {
  render: () => ({
    moduleMetadata: { imports: valueImports },
    template: `
      <div class="flex flex-col gap-4 max-w-md">
        <iv-progress-bar [value]="35" tone="primary" size="xs">
          <iv-progress-bar-value>35%</iv-progress-bar-value>
        </iv-progress-bar>
        <iv-progress-bar [value]="100" tone="success" size="sm">
          <iv-progress-bar-value>100%</iv-progress-bar-value>
        </iv-progress-bar>
        <iv-progress-bar [value]="72" tone="warning" size="md">
          <iv-progress-bar-value>72%</iv-progress-bar-value>
        </iv-progress-bar>
        <iv-progress-bar [value]="20" tone="danger" size="sm">
          <iv-progress-bar-value>20%</iv-progress-bar-value>
        </iv-progress-bar>
        <iv-progress-bar [indeterminate]="true" tone="primary" size="sm" ariaLabel="Syncing inventory" />
      </div>
    `,
  }),
};
