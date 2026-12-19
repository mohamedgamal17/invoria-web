import { InjectionToken, type Signal } from '@angular/core';

export interface IvCheckboxContext {
  readonly required: Signal<boolean>;
  readonly descriptionId: Signal<string>;
}

export const IV_CHECKBOX_CONTEXT = new InjectionToken<IvCheckboxContext>('IV_CHECKBOX_CONTEXT');
