import { InjectionToken, type Signal } from '@angular/core';
import type { IvStepState } from './stepper.types';

export interface IvStepBarContext {
  readonly activeIndex: Signal<number>;
  readonly pulse: Signal<boolean>;
  readonly clickable: Signal<boolean>;
  readonly getItemIndex: (item: unknown) => number;
  readonly isLastItem: (item: unknown) => boolean;
  readonly resolveState: (item: unknown, explicitState: IvStepState | null) => IvStepState;
  readonly notifyClick: (index: number) => void;
}

export const IV_STEP_BAR_CONTEXT = new InjectionToken<IvStepBarContext>('IV_STEP_BAR_CONTEXT');
