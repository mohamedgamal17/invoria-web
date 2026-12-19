import { IvToolbarCenterComponent } from './toolbar-center/toolbar-center.component';
import { IvToolbarEndComponent } from './toolbar-end/toolbar-end.component';
import { IvToolbarStartComponent } from './toolbar-start/toolbar-start.component';
import { IvToolbarComponent } from './toolbar/toolbar.component';

export { IvToolbarComponent, type IvToolbarVariant } from './toolbar/toolbar.component';
export { IvToolbarStartComponent } from './toolbar-start/toolbar-start.component';
export { IvToolbarCenterComponent } from './toolbar-center/toolbar-center.component';
export { IvToolbarEndComponent } from './toolbar-end/toolbar-end.component';

export const IV_TOOLBAR_COMPONENTS = [
  IvToolbarComponent,
  IvToolbarStartComponent,
  IvToolbarCenterComponent,
  IvToolbarEndComponent,
] as const;
