import { InjectionToken, type Signal } from '@angular/core';

export interface IvMenuContext {
  readonly closeOnSelect: Signal<boolean>;
  notifyItemSelected(item: unknown, event: MouseEvent): void;
  closeMenu(): void;
}

export interface IvMenuGroupContext {
  readonly disabled: Signal<boolean>;
}

export const IV_MENU_CONTEXT = new InjectionToken<IvMenuContext>('IV_MENU_CONTEXT');
export const IV_MENU_GROUP_CONTEXT = new InjectionToken<IvMenuGroupContext>('IV_MENU_GROUP_CONTEXT');
