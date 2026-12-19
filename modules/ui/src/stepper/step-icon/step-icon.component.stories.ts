import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepComponent } from '../step';
import { IvStepIconComponent } from './step-icon.component';

const meta: Meta<IvStepIconComponent> = {
  title: 'UI/Stepper/StepIcon',
  component: IvStepIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvStepIconComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvStepComponent, IvStepIconComponent] },
    template: `<iv-step [value]="1"><iv-step-icon>1</iv-step-icon>Details</iv-step>`,
  }),
};
