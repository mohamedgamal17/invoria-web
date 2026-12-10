import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IvStepComponent } from '../step';
import { IvStepPanelComponent } from '../step-panel';
import { IvStepperComponent } from './stepper.component';

const meta: Meta<IvStepperComponent> = {
  title: 'UI/Stepper/IvStepper',
  component: IvStepperComponent,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
    },
    linear: { control: 'boolean' },
  },
  args: {
    activeStep: 1,
    linear: false,
    orientation: 'horizontal',
  },
};

export default meta;
type Story = StoryObj<IvStepperComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: [IvStepComponent, IvStepPanelComponent, IvButtonComponent],
    },
    template: `
      <iv-stepper [activeStep]="activeStep" [linear]="linear" [orientation]="orientation">
        <iv-step [value]="1" label="Details" description="Basic info" />
        <iv-step [value]="2" label="Items" description="Line items" />
        <iv-step [value]="3" label="Review" description="Confirm" />

        <iv-step-panel [value]="1">
          <ng-template #content let-activateStep="activateStep">
            <div class="p-4 border border-border rounded-lg space-y-4">
              <p class="text-sm">Enter customer and payment details.</p>
              <iv-button text="Continue" (click)="activateStep(2)" />
            </div>
          </ng-template>
        </iv-step-panel>

        <iv-step-panel [value]="2">
          <ng-template #content let-activateStep="activateStep">
            <div class="p-4 border border-border rounded-lg space-y-4">
              <p class="text-sm">Add line items.</p>
              <div class="flex gap-2">
                <iv-button text="Back" appearance="outline" variant="secondary" (click)="activateStep(1)" />
                <iv-button text="Next" (click)="activateStep(3)" />
              </div>
            </div>
          </ng-template>
        </iv-step-panel>

        <iv-step-panel [value]="3">
          <ng-template #content let-activateStep="activateStep">
            <div class="p-4 border border-border rounded-lg space-y-4">
              <p class="text-sm">Review and submit.</p>
              <iv-button text="Back" appearance="outline" variant="secondary" (click)="activateStep(2)" />
            </div>
          </ng-template>
        </iv-step-panel>
      </iv-stepper>
    `,
  }),
};
