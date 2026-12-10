import { InjectionToken, type Signal } from '@angular/core';
import type { IvStepperOrientation, IvStepState, IvStepValue } from './stepper.types';

export interface IvStepperContext {
  readonly activeStep: Signal<IvStepValue>;
  readonly linear: Signal<boolean>;
  readonly orientation: Signal<IvStepperOrientation>;
  selectStep(value: IvStepValue): void;
  getStepIndex(value: IvStepValue): number;
  getActiveIndex(): number;
  resolveStepState(value: IvStepValue, explicitState: IvStepState | null): IvStepState;
  canSelectStep(value: IvStepValue, disabled: boolean): boolean;
  isLastStep(value: IvStepValue): boolean;
}

export const IV_STEPPER_CONTEXT = new InjectionToken<IvStepperContext>('IV_STEPPER_CONTEXT');
