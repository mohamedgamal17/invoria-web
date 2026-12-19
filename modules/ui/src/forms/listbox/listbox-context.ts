import { InjectionToken, type Signal } from '@angular/core';

export interface IvListboxOptionRef<TValue = unknown> {
  readonly id: string;
  readonly value: TValue;
  readonly label: string;
  readonly disabled: boolean;
  setVisible(visible: boolean): void;
}

export interface IvListboxContext<TValue = unknown> {
  readonly multiple: Signal<boolean>;
  readonly activeOptionId: Signal<string | null>;
  isSelected(value: TValue): boolean;
  selectOption(option: IvListboxOptionRef<TValue>, event?: Event): void;
  highlightOption(optionId: string): void;
}

export const IV_LISTBOX_CONTEXT = new InjectionToken<IvListboxContext>('IV_LISTBOX_CONTEXT');
