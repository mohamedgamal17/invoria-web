import { IvProgressBarComponent } from './progress-bar';
import { IvProgressBarValueComponent } from './progress-bar-value';

export { IvProgressBarComponent } from './progress-bar';
export { IvProgressBarValueComponent } from './progress-bar-value';
export {
  IV_PROGRESS_BAR_CONTEXT,
  type IvProgressBarContext,
} from './progress-bar-context';
export type { IvProgressBarSize, IvProgressBarTone } from './progress-bar.types';

export const IV_PROGRESS_BAR_COMPONENTS = [
  IvProgressBarComponent,
  IvProgressBarValueComponent,
] as const;
