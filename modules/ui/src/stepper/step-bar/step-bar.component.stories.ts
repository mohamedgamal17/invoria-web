import type { Meta, StoryObj } from '@storybook/angular';
import { Ban, CheckCircle, Clock, PackageCheck, RefreshCw } from 'lucide-angular';
import { IvStepBarComponent } from './step-bar.component';

const meta: Meta<IvStepBarComponent> = {
  title: 'UI/Stepper/IvStepBar',
  component: IvStepBarComponent,
  tags: ['autodocs'],
  argTypes: {
    activeIndex: { control: { type: 'number', min: 0, max: 3 } },
    pulse: { control: 'boolean' },
    clickable: { control: 'boolean' },
    caption: { control: 'text' },
  },
  args: {
    activeIndex: 2,
    pulse: true,
    clickable: false,
    caption: 'Allocating inventory from main warehouse.',
    steps: [
      { label: 'Pending', icon: Clock },
      { label: 'Processing', icon: RefreshCw },
      { label: 'Allocating', icon: PackageCheck },
      { label: 'Completed', icon: CheckCircle },
    ],
  },
};

export default meta;
type Story = StoryObj<IvStepBarComponent>;

export const Default: Story = {};

export const ErrorState: Story = {
  args: {
    activeIndex: 2,
    pulse: false,
    caption: 'Order was cancelled before completion.',
    steps: [
      { label: 'Pending', icon: Clock },
      { label: 'Processing', icon: RefreshCw },
      { label: 'Cancelled', icon: Ban, state: 'error' },
    ],
  },
};
