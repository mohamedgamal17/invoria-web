import { IvTableBodyComponent } from './table-body/table-body.component';
import { IvTableCaptionComponent } from './table-caption/table-caption.component';
import { IvTableCellComponent } from './table-cell/table-cell.component';
import { IvTableEmptyComponent } from './table-empty/table-empty.component';
import { IvTableFooterComponent } from './table-footer/table-footer.component';
import { IvTableHeadComponent } from './table-head/table-head.component';
import { IvTableHeaderComponent } from './table-header/table-header.component';
import { IvTableRowComponent } from './table-row/table-row.component';
import { IvTableComponent } from './table/table.component';

export { IvTableComponent } from './table/table.component';
export { IvTableCaptionComponent } from './table-caption/table-caption.component';
export { IvTableHeaderComponent } from './table-header/table-header.component';
export { IvTableBodyComponent } from './table-body/table-body.component';
export { IvTableRowComponent } from './table-row/table-row.component';
export { IvTableHeadComponent } from './table-head/table-head.component';
export { IvTableCellComponent } from './table-cell/table-cell.component';
export { IvTableEmptyComponent } from './table-empty/table-empty.component';
export { IvTableFooterComponent } from './table-footer/table-footer.component';
export {
  IV_TABLE_FILTER_COMPONENTS,
  IvTableFilterActionsComponent,
  IvTableFilterComponent,
  IvTableFilterFieldsComponent,
  IvTableFilterHeaderComponent,
} from './table-filter';
export type {
  IvTableAlign,
  IvTableDensity,
  IvTableFilterVariant,
  IvTableSortOrder,
} from './table.types';

export const IV_TABLE_COMPONENTS = [
  IvTableComponent,
  IvTableCaptionComponent,
  IvTableHeaderComponent,
  IvTableBodyComponent,
  IvTableRowComponent,
  IvTableHeadComponent,
  IvTableCellComponent,
  IvTableEmptyComponent,
  IvTableFooterComponent,
] as const;
