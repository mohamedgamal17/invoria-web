import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepComponent } from '../step';
import { IvStepLabelComponent } from './step-label.component';

const meta: Meta<IvStepLabelComponent> = {
  title: 'UI/Stepper/StepLabel',
  component: IvStepLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvStepLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvStepComponent, IvStepLabelComponent] },
    template: `<iv-step [value]="1"><iv-step-label>Customer Info</iv-step-label></iv-step>`,
  }),
};
