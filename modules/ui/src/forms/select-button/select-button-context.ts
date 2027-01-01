import { InjectionToken, type Signal } from '@angular/core';
import type { IvSize } from '../../common';
import type { IvSelectButtonVariant } from './select-button.types';

export interface IvSelectButtonItemRef {
  readonly value: Signal<unknown>;
  readonly effectiveDisabled: Signal<boolean>;
  focusButton(): void;
}

export interface IvSelectButtonContext {
  readonly value: Signal<unknown>;
  readonly multiple: Signal<boolean>;
  readonly disabled: Signal<boolean>;
  readonly size: Signal<IvSize>;
  readonly variant: Signal<IvSelectButtonVariant>;
  readonly fullWidth: Signal<boolean>;
  readonly wrap: Signal<boolean>;
  isSelected(itemValue: unknown): boolean;
  isTabStop(item: IvSelectButtonItemRef): boolean;
  selectItem(itemValue: unknown): void;
  markTouched(): void;
  registerItem(item: IvSelectButtonItemRef): void;
  unregisterItem(item: IvSelectButtonItemRef): void;
  handleItemKeydown(event: KeyboardEvent, item: IvSelectButtonItemRef): void;
}

export const IV_SELECT_BUTTON_CONTEXT = new InjectionToken<IvSelectButtonContext>(
  'IV_SELECT_BUTTON_CONTEXT',
);
