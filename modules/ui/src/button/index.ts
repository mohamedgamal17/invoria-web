import { IvButtonComponent } from './button';
import { IvButtonIconComponent } from './button-icon';
import { IvButtonLabelComponent } from './button-label';
import { IvButtonLoadingComponent } from './button-loading';

export { IvButtonComponent } from './button';
export { IvButtonIconComponent } from './button-icon';
export { IvButtonLabelComponent } from './button-label';
export { IvButtonLoadingComponent } from './button-loading';
export type {
  IvButtonAppearance,
  IvButtonIconPosition,
  IvButtonShape,
  IvButtonSize,
  IvButtonType,
  IvButtonVariant,
} from './button.types';

export const IV_BUTTON_COMPONENTS = [
  IvButtonComponent,
  IvButtonIconComponent,
  IvButtonLabelComponent,
  IvButtonLoadingComponent,
] as const;
