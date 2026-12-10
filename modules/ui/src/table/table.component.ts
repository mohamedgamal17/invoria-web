import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  input,
  model,
  output,
  TemplateRef,
} from '@angular/core';
import { ArrowDown, ArrowUp, ArrowUpDown, LucideAngularModule } from 'lucide-angular';
import { IvBaseComponent } from '../common';
import { IvPaginatorComponent, type IvPaginatorPageEvent } from '../paginator';
import type {
  IvTableCellTemplateContext,
  IvTableColumn,
  IvTableDensity,
  IvTableRowTemplateContext,
  IvTableSelectionMode,
  IvTableSortEvent,
  IvTableSortOrder,
} from './table.types';

function defaultCompareRows<TRow>(left: TRow, right: TRow): boolean {
  return Object.is(left, right);
}

/**
 * Pure, generic data table organism (`iv-table`).
 * Supports declarative `columns` (with `#cell` overrides), full `#header`/`#row`/`#footer`
 * templates, client or server-side sorting, optional integrated `iv-paginator`,
 * row selection, loading shimmer rows, and custom `#empty` states.
 */
@Component({
  selector: 'iv-table',
  standalone: true,
  imports: [NgTemplateOutlet, LucideAngularModule, IvPaginatorComponent],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTableComponent<TRow = unknown> extends IvBaseComponent {
  rows = input<readonly TRow[]>([]);
  columns = input<readonly IvTableColumn<TRow>[]>([]);
  dataKey = input<string>('id');
  trackBy = input<((index: number, row: TRow) => unknown) | null>(null);

  loading = input<boolean>(false);
  loadingRows = input<number>(5);
  density = input<IvTableDensity>('default');
  striped = input<boolean>(false);
  hoverable = input<boolean>(true);
  bordered = input<boolean>(true);
  stickyHeader = input<boolean>(false);
  minWidth = input<string>('');
  emptyMessage = input<string>('No records found');

  paginator = input<boolean>(false);
  lazy = input<boolean>(true);
  first = input<number>(0);
  pageSize = input<number>(25);
  totalRecords = input<number>(0);
  pageSizeOptions = input<readonly number[]>([25, 50, 100, 200]);

  sortField = model<string | null>(null);
  sortOrder = model<IvTableSortOrder | null>(null);
  clientSort = input<boolean>(false);

  selectionMode = input<IvTableSelectionMode>('none');
  selectedRows = model<readonly TRow[]>([]);
  compareWith = input<(left: TRow, right: TRow) => boolean>(defaultCompareRows);
  clickableRows = input<boolean>(false);

  captionTemplate = input<TemplateRef<void> | null>(null);
  headerTemplate = input<TemplateRef<void> | null>(null);
  rowTemplate = input<TemplateRef<IvTableRowTemplateContext<TRow>> | null>(null);
  cellTemplate = input<TemplateRef<IvTableCellTemplateContext<TRow>> | null>(null);
  footerTemplate = input<TemplateRef<void> | null>(null);
  loadingTemplate = input<TemplateRef<void> | null>(null);
  emptyTemplate = input<TemplateRef<void> | null>(null);

  pageChange = output<IvPaginatorPageEvent>();
  sortChange = output<IvTableSortEvent>();
  rowClick = output<TRow>();

  private readonly projectedCaptionTemplate = contentChild<TemplateRef<void>>('caption');
  private readonly projectedHeaderTemplate = contentChild<TemplateRef<void>>('header');
  private readonly projectedRowTemplate = contentChild<
    TemplateRef<IvTableRowTemplateContext<TRow>>
  >('row');
  private readonly projectedCellTemplate = contentChild<
    TemplateRef<IvTableCellTemplateContext<TRow>>
  >('cell');
  private readonly projectedFooterTemplate = contentChild<TemplateRef<void>>('footer');
  private readonly projectedLoadingTemplate = contentChild<TemplateRef<void>>('loading');
  private readonly projectedEmptyTemplate = contentChild<TemplateRef<void>>('empty');

  protected readonly sortAscIcon = ArrowUp;
  protected readonly sortDescIcon = ArrowDown;
  protected readonly sortNeutralIcon = ArrowUpDown;

  protected readonly effectiveCaptionTemplate = computed(
    () => this.captionTemplate() ?? this.projectedCaptionTemplate() ?? null,
  );
  protected readonly effectiveHeaderTemplate = computed(
    () => this.headerTemplate() ?? this.projectedHeaderTemplate() ?? null,
  );
  protected readonly effectiveRowTemplate = computed(
    () => this.rowTemplate() ?? this.projectedRowTemplate() ?? null,
  );
  protected readonly effectiveCellTemplate = computed(
    () => this.cellTemplate() ?? this.projectedCellTemplate() ?? null,
  );
  protected readonly effectiveFooterTemplate = computed(
    () => this.footerTemplate() ?? this.projectedFooterTemplate() ?? null,
  );
  protected readonly effectiveLoadingTemplate = computed(
    () => this.loadingTemplate() ?? this.projectedLoadingTemplate() ?? null,
  );
  protected readonly effectiveEmptyTemplate = computed(
    () => this.emptyTemplate() ?? this.projectedEmptyTemplate() ?? null,
  );

  protected readonly sortedRows = computed<readonly TRow[]>(() => {
    const sourceRows = this.rows();
    const field = this.sortField();
    const order = this.sortOrder();
    if (!this.clientSort() || !field || !order) {
      return sourceRows;
    }

    const direction = order === 'asc' ? 1 : -1;
    return [...sourceRows].sort((leftRow, rightRow) => {
      const leftVal = this.readField(leftRow, field);
      const rightVal = this.readField(rightRow, field);

      if (leftVal === rightVal) {
        return 0;
      }
      if (leftVal === null || leftVal === undefined) {
        return 1;
      }
      if (rightVal === null || rightVal === undefined) {
        return -1;
      }
      if (typeof leftVal === 'number' && typeof rightVal === 'number') {
        return (leftVal - rightVal) * direction;
      }
      return String(leftVal).localeCompare(String(rightVal)) * direction;
    });
  });

  protected readonly displayedRows = computed<readonly TRow[]>(() => {
    const allSorted = this.sortedRows();
    if (!this.paginator() || this.lazy()) {
      return allSorted;
    }
    const startIndex = Math.max(0, this.first());
    const count = Math.max(1, this.pageSize());
    return allSorted.slice(startIndex, startIndex + count);
  });

  protected readonly effectiveTotalRecords = computed(() => {
    if (this.lazy()) {
      return this.totalRecords();
    }
    return this.totalRecords() || this.rows().length;
  });

  protected readonly loadingRowIndices = computed(() => {
    const count = Math.max(1, this.loadingRows());
    return Array.from({ length: count }, (_, index) => index);
  });

  protected readonly loadingColumnIndices = computed(() => {
    const count = Math.max(1, this.columns().length || 4);
    return Array.from({ length: count }, (_, index) => index);
  });

  protected readonly totalColumnSpan = computed(() => {
    const baseCols = Math.max(1, this.columns().length || 4);
    return this.selectionMode() !== 'none' ? baseCols + 1 : baseCols;
  });

  protected readonly allDisplayedSelected = computed(() => {
    const visible = this.displayedRows();
    if (visible.length === 0) {
      return false;
    }
    return visible.every((row) => this.isRowSelected(row));
  });

  protected readonly someDisplayedSelected = computed(() => {
    const visible = this.displayedRows();
    if (visible.length === 0) {
      return false;
    }
    const selectedCount = visible.filter((row) => this.isRowSelected(row)).length;
    return selectedCount > 0 && selectedCount < visible.length;
  });

  protected readonly shellClasses = computed(() => {
    const classes = ['iv-table-shell'];
    if (this.bordered()) {
      classes.push('iv-table-shell--bordered');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected readonly tableClasses = computed(() => {
    const classes = ['iv-table', `iv-table--density-${this.density()}`];
    if (this.striped()) {
      classes.push('iv-table--striped');
    }
    if (this.hoverable()) {
      classes.push('iv-table--hoverable');
    }
    if (this.stickyHeader()) {
      classes.push('iv-table--sticky-header');
    }
    return classes.join(' ');
  });

  protected resolveTrackKey(index: number, row: TRow): unknown {
    const customTrackBy = this.trackBy();
    if (customTrackBy) {
      return customTrackBy(index, row);
    }
    if (row !== null && typeof row === 'object') {
      const keyValue = (row as Record<string, unknown>)[this.dataKey()];
      if (keyValue !== undefined && keyValue !== null) {
        return keyValue;
      }
    }
    return index;
  }

  protected resolveCellValue(row: TRow, column: IvTableColumn<TRow>): unknown {
    return this.readField(row, column.key);
  }

  protected formatCellValue(row: TRow, column: IvTableColumn<TRow>): string {
    if (column.formatter) {
      return column.formatter(row);
    }
    const rawValue = this.readField(row, column.key);
    return rawValue !== undefined && rawValue !== null ? String(rawValue) : '';
  }

  protected headerCellClasses(column: IvTableColumn<TRow>): string {
    const classes = [`iv-table__cell--${column.align ?? 'left'}`];
    if (column.headerClass) {
      classes.push(column.headerClass);
    }
    return classes.join(' ');
  }

  protected bodyCellClasses(column: IvTableColumn<TRow>): string {
    const classes = [`iv-table__cell--${column.align ?? 'left'}`];
    if (column.cellClass) {
      classes.push(column.cellClass);
    }
    return classes.join(' ');
  }

  protected resolveAriaSort(column: IvTableColumn<TRow>): string | null {
    if (!column.sortable) {
      return null;
    }
    if (this.sortField() !== column.key || !this.sortOrder()) {
      return 'none';
    }
    return this.sortOrder() === 'asc' ? 'ascending' : 'descending';
  }

  protected onSortColumn(column: IvTableColumn<TRow>): void {
    if (!column.sortable) {
      return;
    }
    const nextOrder: IvTableSortOrder =
      this.sortField() === column.key && this.sortOrder() === 'asc' ? 'desc' : 'asc';

    this.sortField.set(column.key);
    this.sortOrder.set(nextOrder);
    this.sortChange.emit({ field: column.key, order: nextOrder });
  }

  protected isRowSelected(row: TRow): boolean {
    const comparator = this.compareWith();
    return this.selectedRows().some((selectedRow) => comparator(selectedRow, row));
  }

  protected toggleRowSelection(row: TRow): void {
    const mode = this.selectionMode();
    if (mode === 'none') {
      return;
    }

    if (mode === 'single') {
      this.selectedRows.set([row]);
      return;
    }

    const comparator = this.compareWith();
    const currentlySelected = this.isRowSelected(row);
    if (currentlySelected) {
      this.selectedRows.set(
        this.selectedRows().filter((existingRow) => !comparator(existingRow, row)),
      );
      return;
    }
    this.selectedRows.set([...this.selectedRows(), row]);
  }

  protected toggleSelectAll(): void {
    if (this.selectionMode() !== 'multiple') {
      return;
    }
    const visible = this.displayedRows();
    const comparator = this.compareWith();

    if (this.allDisplayedSelected()) {
      this.selectedRows.set(
        this.selectedRows().filter(
          (selectedRow) => !visible.some((visibleRow) => comparator(selectedRow, visibleRow)),
        ),
      );
      return;
    }

    const merged = [...this.selectedRows()];
    for (const visibleRow of visible) {
      if (!merged.some((selectedRow) => comparator(selectedRow, visibleRow))) {
        merged.push(visibleRow);
      }
    }
    this.selectedRows.set(merged);
  }

  protected onRowClick(row: TRow): void {
    if (this.selectionMode() !== 'none') {
      this.toggleRowSelection(row);
    }
    if (this.clickableRows()) {
      this.rowClick.emit(row);
    }
  }

  private readField(row: TRow, fieldPath: string): unknown {
    if (row === null || row === undefined || typeof row !== 'object') {
      return undefined;
    }
    const segments = fieldPath.split('.');
    let currentValue: unknown = row;
    for (const segment of segments) {
      if (currentValue === null || currentValue === undefined || typeof currentValue !== 'object') {
        return undefined;
      }
      currentValue = (currentValue as Record<string, unknown>)[segment];
    }
    return currentValue;
  }
}
