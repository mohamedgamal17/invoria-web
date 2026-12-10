import { InjectionToken, type Signal } from '@angular/core';
import type { IvTabsSize, IvTabsVariant, IvTabValue } from './tabs.types';

export interface IvTabsContext {
  readonly activeValue: Signal<IvTabValue | null>;
  readonly lazy: Signal<boolean>;
  readonly keepAlive: Signal<boolean>;
  readonly variant: Signal<IvTabsVariant>;
  readonly size: Signal<IvTabsSize>;
  readonly fullWidth: Signal<boolean>;
  selectTab(value: IvTabValue): void;
  getTabId(value: IvTabValue): string;
  getPanelId(value: IvTabValue): string;
  hasBeenActivated(value: IvTabValue): boolean;
}

export const IV_TABS_CONTEXT = new InjectionToken<IvTabsContext>('IV_TABS_CONTEXT');
