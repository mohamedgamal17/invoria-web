import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepPanelComponent } from '../step-panel';
import {
  IvStepDescriptionComponent,
  IvStepIconComponent,
  IvStepLabelComponent,
  IvStepperComponent,
} from '../index';
import { IvStepComponent } from './step.component';

const meta: Meta<IvStepComponent> = {
  title: 'UI/Stepper/IvStep',
  component: IvStepComponent,
  tags: ['autodocs'],
  args: {
    value: 1,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<IvStepComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: [
        IvStepperComponent,
        IvStepPanelComponent,
        IvStepComponent,
        IvStepIconComponent,
        IvStepLabelComponent,
        IvStepDescriptionComponent,
      ],
    },
    template: `
      <iv-stepper [activeStep]="1">
        <iv-step [value]="value" [disabled]="disabled">
          <iv-step-label>Account Details</iv-step-label>
          <iv-step-description>Required information</iv-step-description>
        </iv-step>
        <iv-step [value]="2">
          <iv-step-label>Confirmation</iv-step-label>
        </iv-step>
        <iv-step-panel [value]="1">Step 1 content</iv-step-panel>
        <iv-step-panel [value]="2">Step 2 content</iv-step-panel>
      </iv-stepper>
    `,
  }),
};
