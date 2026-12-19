import { IvSelectComponent } from './select';
import { IvSelectDropdownIconComponent } from './select-dropdown-icon';
import { IvSelectEmptyComponent } from './select-empty';
import { IvSelectPlaceholderComponent } from './select-placeholder';
import { IvSelectPrefixComponent } from './select-prefix';
import { IvSelectValueComponent } from './select-value';

export { IvSelectComponent } from './select';
export { IvSelectPrefixComponent } from './select-prefix';
export { IvSelectPlaceholderComponent } from './select-placeholder';
export { IvSelectValueComponent } from './select-value';
export { IvSelectEmptyComponent } from './select-empty';
export { IvSelectDropdownIconComponent } from './select-dropdown-icon';
export type {
  IvSelectChangeEvent,
  IvSelectDropdownIconTemplateContext,
  IvSelectOption,
  IvSelectOptionTemplateContext,
  IvSelectSelectedItemTemplateContext,
  IvSelectSize,
  IvSelectSummaryTemplateContext,
  IvSelectValueTemplateContext,
} from './select.types';

export const IV_SELECT_COMPONENTS = [
  IvSelectComponent,
  IvSelectPrefixComponent,
  IvSelectPlaceholderComponent,
  IvSelectValueComponent,
  IvSelectEmptyComponent,
  IvSelectDropdownIconComponent,
] as const;
