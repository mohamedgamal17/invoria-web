import type { Meta, StoryObj } from '@storybook/angular';
import { Check, Clock, Cog, FileText, Search, Truck, X } from 'lucide-angular';
import { StatusStepsComponent, type StatusStep } from './status-steps.component';

const standardOrderSteps: StatusStep[] = [
  { label: 'Pending', icon: Clock },
  { label: 'Processing', icon: Cog },
  { label: 'Dispatched', icon: Truck },
  { label: 'Completed', icon: Check },
];

const returnStepsWithDanger: StatusStep[] = [
  { label: 'Requested', icon: FileText },
  { label: 'Inspection', icon: Search },
  { label: 'Rejected', icon: X, severity: 'danger' },
];

const meta: Meta<StatusStepsComponent> = {
  title: 'UI/StatusSteps',
  component: StatusStepsComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<StatusStepsComponent>;

export const InitialStep: Story = {
  args: {
    steps: standardOrderSteps,
    activeIndex: 0,
    caption: 'Order submitted and awaiting warehouse confirmation',
    pulse: false,
  },
};

export const InProgressPulsing: Story = {
  args: {
    steps: standardOrderSteps,
    activeIndex: 1,
    caption: 'Warehouse is packaging items',
    pulse: true,
  },
};

export const Dispatched: Story = {
  args: {
    steps: standardOrderSteps,
    activeIndex: 2,
    caption: 'Courier on route',
    pulse: false,
  },
};

export const FullyCompleted: Story = {
  args: {
    steps: standardOrderSteps,
    activeIndex: 3,
    caption: 'Delivered and acknowledged',
    pulse: false,
  },
};

export const WithDangerSeverity: Story = {
  args: {
    steps: returnStepsWithDanger,
    activeIndex: 2,
    caption: 'Return rejected due to missing original tags',
    pulse: false,
  },
};
