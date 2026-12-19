import { IvAlertActionsComponent } from './alert-actions/alert-actions.component';
import { IvAlertDescriptionComponent } from './alert-description/alert-description.component';
import { IvAlertIconComponent } from './alert-icon/alert-icon.component';
import { IvAlertTitleComponent } from './alert-title/alert-title.component';
import { IvAlertComponent } from './alert/alert.component';

export { IvAlertComponent } from './alert/alert.component';
export { IvAlertIconComponent } from './alert-icon/alert-icon.component';
export { IvAlertTitleComponent } from './alert-title/alert-title.component';
export { IvAlertDescriptionComponent } from './alert-description/alert-description.component';
export { IvAlertActionsComponent } from './alert-actions/alert-actions.component';
export type { IvAlertSeverity, IvAlertVariant } from './alert.types';

export const IV_ALERT_COMPONENTS = [
  IvAlertComponent,
  IvAlertIconComponent,
  IvAlertTitleComponent,
  IvAlertDescriptionComponent,
  IvAlertActionsComponent,
] as const;
