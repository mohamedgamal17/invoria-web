import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  forwardRef,
  input,
  model,
  output,
} from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IvStepComponent } from '../step/step.component';
import { IV_STEPPER_CONTEXT, type IvStepperContext } from '../stepper-context';
import type { IvStepperOrientation, IvStepState, IvStepValue } from '../stepper.types';

/**
 * Interactive multi-step wizard container (`iv-stepper`).
 * Coordinates `<iv-step>` headers and `<iv-step-panel>` contents with optional `linear` progression.
 */
@Component({
  selector: 'iv-stepper',
  standalone: true,
  providers: [
    {
      provide: IV_STEPPER_CONTEXT,
      useFactory: (component: IvStepperComponent): IvStepperContext => component.context,
      deps: [IvStepperComponent],
    },
  ],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvStepperComponent extends IvBaseComponent {
  activeStep = model<IvStepValue>(1);
  linear = input<boolean>(false);
  orientation = input<IvStepperOrientation>('horizontal');

  stepChange = output<IvStepValue>();

  private readonly stepChildren = contentChildren(forwardRef(() => IvStepComponent));

  readonly context: IvStepperContext = {
    activeStep: this.activeStep.asReadonly(),
    linear: this.linear,
    orientation: this.orientation,
    selectStep: (nextValue: IvStepValue) => this.selectStep(nextValue),
    getStepIndex: (stepValue: IvStepValue) =>
      this.stepChildren().findIndex((step) => Object.is(step.value(), stepValue)),
    getActiveIndex: () =>
      this.stepChildren().findIndex((step) => Object.is(step.value(), this.activeStep())),
    resolveStepState: (stepValue: IvStepValue, explicitState: IvStepState | null): IvStepState => {
      if (explicitState) {
        return explicitState;
      }
      const stepIndex = this.context.getStepIndex(stepValue);
      const activeIndex = this.context.getActiveIndex();
      if (Object.is(this.activeStep(), stepValue)) {
        return 'active';
      }
      if (stepIndex >= 0 && activeIndex >= 0 && stepIndex < activeIndex) {
        return 'complete';
      }
      return 'pending';
    },
    canSelectStep: (stepValue: IvStepValue, disabled: boolean): boolean => {
      if (disabled) {
        return false;
      }
      if (!this.linear()) {
        return true;
      }
      const stepIndex = this.context.getStepIndex(stepValue);
      const activeIndex = this.context.getActiveIndex();
      return stepIndex <= activeIndex;
    },
    isLastStep: (stepValue: IvStepValue): boolean => {
      const steps = this.stepChildren();
      if (steps.length === 0) {
        return false;
      }
      return Object.is(steps[steps.length - 1].value(), stepValue);
    },
  };

  protected readonly stepperClasses = computed(() => {
    const classes = ['iv-stepper', `iv-stepper--${this.orientation()}`];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  selectStep(nextValue: IvStepValue): void {
    if (Object.is(this.activeStep(), nextValue)) {
      return;
    }
    this.activeStep.set(nextValue);
    this.stepChange.emit(nextValue);
  }
}
