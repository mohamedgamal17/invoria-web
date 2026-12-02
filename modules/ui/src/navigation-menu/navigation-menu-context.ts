import { InjectionToken, type Signal } from '@angular/core';
import type {
  IvNavigationItemSelectEvent,
  IvNavigationItemVariant,
  IvNavigationOrientation,
  IvNavigationSubmenuTrigger,
} from './navigation-menu/navigation-menu.types';

/**
 * Context exposed by an ancestor `IvNavigationMenuComponent` so nested
 * `IvNavigationItemComponent` instances adapt automatically to orientation,
 * variant, collapsed rail state, accordion mode, and mobile overlay dismissal.
 */
export interface IvNavigationMenuContext {
  readonly orientation: Signal<IvNavigationOrientation>;
  readonly variant: Signal<IvNavigationItemVariant>;
  readonly isCollapsed: Signal<boolean>;
  readonly submenuTrigger: Signal<IvNavigationSubmenuTrigger>;
  readonly closeOnSelect: Signal<boolean>;
  readonly accordion: Signal<boolean>;
  readonly activeExpandedItemId: Signal<string | null>;
  readonly closeSubmenusVersion: Signal<number>;
  readonly notifyItemExpanded: (itemId: string) => void;
  readonly notifyItemSelected: (selectionEvent: IvNavigationItemSelectEvent) => void;
  readonly requestCloseSubmenus: () => void;
  readonly closeMobilePanel: () => void;
}

export const IV_NAVIGATION_MENU_CONTEXT = new InjectionToken<IvNavigationMenuContext>(
  'IV_NAVIGATION_MENU_CONTEXT',
);
