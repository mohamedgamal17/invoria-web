export type IvTableAlign = 'left' | 'center' | 'right';

export type IvTableDensity = 'compact' | 'default' | 'comfortable';

export type IvTableSortOrder = 'asc' | 'desc';

export type IvTableSelectionMode = 'none' | 'single' | 'multiple';

export type IvTableFilterVariant = 'embedded' | 'surface';

export interface IvTableColumn<TRow = unknown> {
  readonly key: string;
  readonly header: string;
  readonly align?: IvTableAlign;
  readonly width?: string;
  readonly sortable?: boolean;
  readonly cellClass?: string;
  readonly headerClass?: string;
  readonly formatter?: (row: TRow) => string;
}

export interface IvTableSortEvent {
  readonly field: string;
  readonly order: IvTableSortOrder;
}

export interface IvTableRowTemplateContext<TRow = unknown> {
  readonly $implicit: TRow;
  readonly index: number;
  readonly selected: boolean;
}

export interface IvTableCellTemplateContext<TRow = unknown> {
  readonly $implicit: TRow;
  readonly column: IvTableColumn<TRow>;
  readonly value: unknown;
  readonly index: number;
}
