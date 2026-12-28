import { IvTreeComponent } from './tree';
import { IvTreeItemComponent } from './tree-item';
import { IvTreeItemBadgeComponent } from './tree-item-badge';
import { IvTreeItemIconComponent } from './tree-item-icon';
import { IvTreeItemLabelComponent } from './tree-item-label';

export { IvTreeComponent, type IvTreeConnectorAppearance, type IvTreeGap } from './tree';
export {
  IvTreeItemComponent,
  TREE_ITEM_ICON_SIZE,
  type IvTreeItemBadge,
  type IvTreeItemVariant,
} from './tree-item';
export { IvTreeItemIconComponent } from './tree-item-icon';
export { IvTreeItemLabelComponent } from './tree-item-label';
export { IvTreeItemBadgeComponent } from './tree-item-badge';

export const IV_TREE_COMPONENTS = [
  IvTreeComponent,
  IvTreeItemComponent,
  IvTreeItemIconComponent,
  IvTreeItemLabelComponent,
  IvTreeItemBadgeComponent,
] as const;
