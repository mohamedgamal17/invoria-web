import { IvAutocompleteComponent } from './autocomplete';
import { IvAutocompleteEmptyComponent } from './autocomplete-empty';
import { IvAutocompleteLoadingComponent } from './autocomplete-loading';
import { IvAutocompleteSelectedComponent } from './autocomplete-selected';

export { IvAutocompleteComponent } from './autocomplete';
export { IvAutocompleteSelectedComponent } from './autocomplete-selected';
export { IvAutocompleteEmptyComponent } from './autocomplete-empty';
export { IvAutocompleteLoadingComponent } from './autocomplete-loading';
export type {
  IvAutocompleteFilterMode,
  IvAutocompleteItemTemplateContext,
  IvAutocompleteSearchEvent,
  IvAutocompleteSelectedItemTemplateContext,
  IvAutocompleteSelectionChangeEvent,
} from './autocomplete.types';

export const IV_AUTOCOMPLETE_COMPONENTS = [
  IvAutocompleteComponent,
  IvAutocompleteSelectedComponent,
  IvAutocompleteEmptyComponent,
  IvAutocompleteLoadingComponent,
] as const;
