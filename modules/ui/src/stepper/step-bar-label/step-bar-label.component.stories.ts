import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepBarLabelComponent } from './step-bar-label.component';

const meta: Meta<IvStepBarLabelComponent> = {
  title: 'UI/Stepper/StepBarLabel',
  component: IvStepBarLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvStepBarLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvStepBarLabelComponent] },
    template: `<iv-step-bar-label>Confirmed</iv-step-bar-label>`,
  }),
};
