import { IvTabComponent } from './tab';
import { IvTabBadgeComponent } from './tab-badge';
import { IvTabIconComponent } from './tab-icon';
import { IvTabLabelComponent } from './tab-label';
import { IvTabListComponent } from './tab-list';
import { IvTabPanelComponent } from './tab-panel';
import { IvTabsComponent } from './tabs';

export { IvTabsComponent } from './tabs';
export { IvTabListComponent } from './tab-list';
export { IvTabComponent } from './tab';
export { IvTabIconComponent } from './tab-icon';
export { IvTabLabelComponent } from './tab-label';
export { IvTabBadgeComponent } from './tab-badge';
export { IvTabPanelComponent } from './tab-panel';
export { IV_TABS_CONTEXT, type IvTabsContext } from './tabs-context';
export type { IvTabsSize, IvTabsVariant, IvTabValue } from './tabs.types';

export const IV_TABS_COMPONENTS = [
  IvTabsComponent,
  IvTabListComponent,
  IvTabComponent,
  IvTabIconComponent,
  IvTabLabelComponent,
  IvTabBadgeComponent,
  IvTabPanelComponent,
] as const;
