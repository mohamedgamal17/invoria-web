export interface IvPaginatorPageEvent {
  readonly first: number;
  readonly rows: number;
  readonly page: number;
  readonly pageCount: number;
  readonly totalRecords: number;
}

export interface IvPaginatorSummaryTemplateContext {
  readonly first: number;
  readonly last: number;
  readonly totalRecords: number;
  readonly page: number;
  readonly pageCount: number;
}
