import { InjectionToken, type Signal } from '@angular/core';

export interface IvProgressBarContext {
  readonly value: Signal<number>;
  readonly max: Signal<number>;
  readonly percentage: Signal<number>;
  readonly roundedPercentage: Signal<number>;
  readonly indeterminate: Signal<boolean>;
}

export const IV_PROGRESS_BAR_CONTEXT = new InjectionToken<IvProgressBarContext>(
  'IV_PROGRESS_BAR_CONTEXT',
);
