import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepPanelComponent } from '../step-panel';
import { IvStepperComponent } from '../stepper';
import { IvStepComponent } from './step.component';

const meta: Meta<IvStepComponent> = {
  title: 'UI/Stepper/IvStep',
  component: IvStepComponent,
  tags: ['autodocs'],
  args: {
    value: 1,
    label: 'Account Details',
    description: 'Required information',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<IvStepComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: [IvStepperComponent, IvStepPanelComponent],
    },
    template: `
      <iv-stepper [activeStep]="1">
        <iv-step [value]="value" [label]="label" [description]="description" [disabled]="disabled" />
        <iv-step [value]="2" label="Confirmation" />
        <iv-step-panel [value]="1">Step 1 content</iv-step-panel>
        <iv-step-panel [value]="2">Step 2 content</iv-step-panel>
      </iv-stepper>
    `,
  }),
};
