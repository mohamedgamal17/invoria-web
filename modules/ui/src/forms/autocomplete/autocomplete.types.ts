export type IvAutocompleteFilterMode = 'remote' | 'local';

export interface IvAutocompleteSearchEvent {
  readonly query: string;
}

export interface IvAutocompleteSelectionChangeEvent<TItem = unknown, TValue = TItem> {
  readonly value: TValue | readonly TValue[] | null;
  readonly selectedItems: readonly TItem[];
}

export interface IvAutocompleteItemTemplateContext<TItem = unknown> {
  readonly $implicit: TItem;
  readonly index: number;
  readonly selected: boolean;
  readonly active: boolean;
}

export interface IvAutocompleteSelectedItemTemplateContext<TItem = unknown, TValue = TItem> {
  readonly $implicit: TValue | null;
  readonly item: TItem | null;
  readonly label: string;
  readonly index: number;
  readonly clear: () => void;
  readonly remove: () => void;
}
