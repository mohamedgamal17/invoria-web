import { IvMenuGroupComponent } from './menu-group/menu-group.component';
import { IvMenuItemComponent } from './menu-item/menu-item.component';
import { IvMenuLabelComponent } from './menu-label/menu-label.component';
import { IvMenuSeparatorComponent } from './menu-separator/menu-separator.component';
import { IvMenuComponent } from './menu/menu.component';

export { IvMenuComponent } from './menu/menu.component';
export { IvMenuItemComponent } from './menu-item/menu-item.component';
export { IvMenuGroupComponent } from './menu-group/menu-group.component';
export { IvMenuLabelComponent } from './menu-label/menu-label.component';
export { IvMenuSeparatorComponent } from './menu-separator/menu-separator.component';
export {
  IV_MENU_CONTEXT,
  IV_MENU_GROUP_CONTEXT,
  type IvMenuContext,
  type IvMenuGroupContext,
} from './menu-context';

export const IV_MENU_COMPONENTS = [
  IvMenuComponent,
  IvMenuItemComponent,
  IvMenuGroupComponent,
  IvMenuLabelComponent,
  IvMenuSeparatorComponent,
] as const;
