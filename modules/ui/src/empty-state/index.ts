import { IvEmptyActionsComponent } from './empty-actions/empty-actions.component';
import { IvEmptyDescriptionComponent } from './empty-description/empty-description.component';
import { IvEmptyMediaComponent } from './empty-media/empty-media.component';
import { IvEmptyStateComponent } from './empty-state/empty-state.component';
import { IvEmptyTitleComponent } from './empty-title/empty-title.component';

export {
  IvEmptyStateComponent,
  type IvEmptyStateSize,
  type IvEmptyStateVariant,
} from './empty-state/empty-state.component';
export { IvEmptyMediaComponent } from './empty-media/empty-media.component';
export { IvEmptyTitleComponent } from './empty-title/empty-title.component';
export { IvEmptyDescriptionComponent } from './empty-description/empty-description.component';
export { IvEmptyActionsComponent } from './empty-actions/empty-actions.component';

export const IV_EMPTY_STATE_COMPONENTS = [
  IvEmptyStateComponent,
  IvEmptyMediaComponent,
  IvEmptyTitleComponent,
  IvEmptyDescriptionComponent,
  IvEmptyActionsComponent,
] as const;
