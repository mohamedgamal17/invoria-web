import { IvCheckboxComponent } from './checkbox';
import { IvCheckboxDescriptionComponent } from './checkbox-description';
import { IvCheckboxLabelComponent } from './checkbox-label';

export { IvCheckboxComponent } from './checkbox';
export { IvCheckboxLabelComponent } from './checkbox-label';
export { IvCheckboxDescriptionComponent } from './checkbox-description';
export { IV_CHECKBOX_CONTEXT, type IvCheckboxContext } from './checkbox-context';
export type { IvCheckboxLabelPosition } from './checkbox.types';

export const IV_CHECKBOX_COMPONENTS = [
  IvCheckboxComponent,
  IvCheckboxLabelComponent,
  IvCheckboxDescriptionComponent,
] as const;
