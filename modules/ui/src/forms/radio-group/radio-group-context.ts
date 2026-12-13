import { InjectionToken, type Signal } from '@angular/core';
import type { IvSize } from '../../common';

export interface IvRadioGroupContext<TValue = unknown> {
  readonly value: Signal<TValue | null>;
  readonly disabled: Signal<boolean>;
  readonly required: Signal<boolean>;
  readonly size: Signal<IvSize>;
  readonly name: Signal<string>;
  readonly valid: Signal<boolean | null>;
  selectValue(nextValue: TValue): void;
  markTouched(): void;
}

export const IV_RADIO_GROUP_CONTEXT = new InjectionToken<IvRadioGroupContext>(
  'IV_RADIO_GROUP_CONTEXT',
);
