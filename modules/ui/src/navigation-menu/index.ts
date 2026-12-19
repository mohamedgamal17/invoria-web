import { IvNavigationGroupComponent } from './navigation-group';
import { IvNavigationGroupLabelComponent } from './navigation-group-label';
import { IvNavigationItemComponent } from './navigation-item';
import { IvNavigationItemBadgeComponent } from './navigation-item-badge';
import { IvNavigationItemIconComponent } from './navigation-item-icon';
import { IvNavigationItemLabelComponent } from './navigation-item-label';
import { IvNavigationMenuComponent } from './navigation-menu';
import { IvNavigationMobileTriggerComponent } from './navigation-mobile-trigger';
import { IvNavigationSeparatorComponent } from './navigation-separator';

export { IvNavigationMenuComponent } from './navigation-menu';
export { IvNavigationItemComponent } from './navigation-item';
export { IvNavigationItemIconComponent } from './navigation-item-icon';
export { IvNavigationItemLabelComponent } from './navigation-item-label';
export { IvNavigationItemBadgeComponent } from './navigation-item-badge';
export { IvNavigationGroupComponent } from './navigation-group';
export { IvNavigationGroupLabelComponent } from './navigation-group-label';
export { IvNavigationSeparatorComponent } from './navigation-separator';
export { IvNavigationMobileTriggerComponent } from './navigation-mobile-trigger';
export {
  IV_NAVIGATION_MENU_CONTEXT,
  type IvNavigationMenuContext,
} from './navigation-menu-context';
export {
  NAVIGATION_ITEM_ICON_SIZE,
  type IvNavigationBadge,
  type IvNavigationItemVariant,
} from './navigation-item';
export type {
  IvNavigationDrawerPosition,
  IvNavigationGap,
  IvNavigationGroupTemplateContext,
  IvNavigationItem,
  IvNavigationItemSelectEvent,
  IvNavigationItemTemplateContext,
  IvNavigationMobileTriggerTemplateContext,
  IvNavigationOrientation,
  IvNavigationResponsiveMode,
  IvNavigationSubmenuTrigger,
} from './navigation-menu';

export const IV_NAVIGATION_COMPONENTS = [
  IvNavigationMenuComponent,
  IvNavigationItemComponent,
  IvNavigationItemIconComponent,
  IvNavigationItemLabelComponent,
  IvNavigationItemBadgeComponent,
  IvNavigationGroupComponent,
  IvNavigationGroupLabelComponent,
  IvNavigationSeparatorComponent,
  IvNavigationMobileTriggerComponent,
] as const;
