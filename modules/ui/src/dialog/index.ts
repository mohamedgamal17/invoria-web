import { IvDialogBodyComponent } from './dialog-body/dialog-body.component';
import { IvDialogDescriptionComponent } from './dialog-description/dialog-description.component';
import { IvDialogFooterComponent } from './dialog-footer/dialog-footer.component';
import { IvDialogHeaderComponent } from './dialog-header/dialog-header.component';
import { IvDialogTitleComponent } from './dialog-title/dialog-title.component';
import { IvDialogComponent } from './dialog/dialog.component';

export { IvDialogComponent } from './dialog/dialog.component';
export { IvDialogHeaderComponent } from './dialog-header/dialog-header.component';
export { IvDialogTitleComponent } from './dialog-title/dialog-title.component';
export { IvDialogDescriptionComponent } from './dialog-description/dialog-description.component';
export { IvDialogBodyComponent } from './dialog-body/dialog-body.component';
export { IvDialogFooterComponent } from './dialog-footer/dialog-footer.component';
export type { IvDialogCloseReason, IvDialogPosition, IvDialogSize } from './dialog.types';

export const IV_DIALOG_COMPONENTS = [
  IvDialogComponent,
  IvDialogHeaderComponent,
  IvDialogTitleComponent,
  IvDialogDescriptionComponent,
  IvDialogBodyComponent,
  IvDialogFooterComponent,
] as const;
