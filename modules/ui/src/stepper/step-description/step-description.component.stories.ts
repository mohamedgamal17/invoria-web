import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepComponent } from '../step';
import { IvStepDescriptionComponent } from './step-description.component';

const meta: Meta<IvStepDescriptionComponent> = {
  title: 'UI/Stepper/StepDescription',
  component: IvStepDescriptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvStepDescriptionComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvStepComponent, IvStepDescriptionComponent] },
    template: `<iv-step [value]="1">Step 1<iv-step-description>Enter details</iv-step-description></iv-step>`,
  }),
};
