import { IvDrawerBodyComponent } from './drawer-body/drawer-body.component';
import { IvDrawerDescriptionComponent } from './drawer-description/drawer-description.component';
import { IvDrawerFooterComponent } from './drawer-footer/drawer-footer.component';
import { IvDrawerHeaderComponent } from './drawer-header/drawer-header.component';
import { IvDrawerTitleComponent } from './drawer-title/drawer-title.component';
import { IvDrawerComponent } from './drawer/drawer.component';

export { IvDrawerComponent } from './drawer/drawer.component';
export { IvDrawerHeaderComponent } from './drawer-header/drawer-header.component';
export { IvDrawerTitleComponent } from './drawer-title/drawer-title.component';
export { IvDrawerDescriptionComponent } from './drawer-description/drawer-description.component';
export { IvDrawerBodyComponent } from './drawer-body/drawer-body.component';
export { IvDrawerFooterComponent } from './drawer-footer/drawer-footer.component';
export type {
  IvDrawerCloseReason,
  IvDrawerPosition,
  IvDrawerSize,
  IvDrawerVariant,
} from './drawer.types';

export const IV_DRAWER_COMPONENTS = [
  IvDrawerComponent,
  IvDrawerHeaderComponent,
  IvDrawerTitleComponent,
  IvDrawerDescriptionComponent,
  IvDrawerBodyComponent,
  IvDrawerFooterComponent,
] as const;
