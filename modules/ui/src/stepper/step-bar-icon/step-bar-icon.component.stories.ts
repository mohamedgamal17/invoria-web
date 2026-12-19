import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepBarIconComponent } from './step-bar-icon.component';

const meta: Meta<IvStepBarIconComponent> = {
  title: 'UI/Stepper/StepBarIcon',
  component: IvStepBarIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvStepBarIconComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvStepBarIconComponent] },
    template: `<iv-step-bar-icon>✓</iv-step-bar-icon>`,
  }),
};
