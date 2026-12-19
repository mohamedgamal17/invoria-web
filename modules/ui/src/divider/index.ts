import { IvDividerComponent } from './divider';
import { IvDividerLabelComponent } from './divider-label';

export { IvDividerComponent } from './divider';
export { IvDividerLabelComponent } from './divider-label';
export type { IvDividerAlign, IvDividerOrientation, IvDividerVariant } from './divider.types';

export const IV_DIVIDER_COMPONENTS = [IvDividerComponent, IvDividerLabelComponent] as const;
