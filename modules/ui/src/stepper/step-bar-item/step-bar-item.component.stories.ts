import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepBarItemComponent } from './step-bar-item.component';

const meta: Meta<IvStepBarItemComponent> = {
  title: 'UI/Stepper/StepBarItem',
  component: IvStepBarItemComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvStepBarItemComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvStepBarItemComponent] },
    template: `<ol class="flex"><iv-step-bar-item state="active">Processing</iv-step-bar-item></ol>`,
  }),
};
