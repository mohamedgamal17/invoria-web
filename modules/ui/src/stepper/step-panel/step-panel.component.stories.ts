import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepComponent } from '../step';
import { IvStepperComponent } from '../stepper';
import { IvStepPanelComponent } from './step-panel.component';

const meta: Meta<IvStepPanelComponent> = {
  title: 'UI/Stepper/IvStepPanel',
  component: IvStepPanelComponent,
  tags: ['autodocs'],
  args: {
    value: 1,
  },
};

export default meta;
type Story = StoryObj<IvStepPanelComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: [IvStepperComponent, IvStepComponent],
    },
    template: `
      <iv-stepper [activeStep]="1">
        <iv-step [value]="1" label="First" />
        <iv-step [value]="2" label="Second" />
        <iv-step-panel [value]="value">
          <div class="p-4 border border-border rounded-lg">Active panel body</div>
        </iv-step-panel>
        <iv-step-panel [value]="2">Second panel</iv-step-panel>
      </iv-stepper>
    `,
  }),
};
