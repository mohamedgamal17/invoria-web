import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  FileText,
  LucideAngularModule,
} from 'lucide-angular';
import {
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PAGE_SIZE_OPTIONS,
  type FinancialObligation,
  type FinancialObligationStatus,
  financialObligationStatusLabel,
  financialObligationStatusSeverity,
  type PaginatorPageEvent,
} from '@invoria/utils';
import { IvButtonComponent } from '../../button';
import { IvCardComponent } from '../../card';
import { IvSelectComponent, type IvSelectOption } from '../../forms';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import {
  DEFAULT_LIST_SKELETON_COLUMNS,
  ListSkeletonComponent,
} from '../list-skeleton/list-skeleton.component';
import { SurfaceCardComponent } from '../surface-card/surface-card.component';

/**
 * Responsive table/cards for paged payables and receivables built with
 * `<iv-card>`, `<iv-button>`, `<iv-select>`, and semantic tokens.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release.
 */
@Component({
  selector: 'app-financial-obligation-list',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    IvButtonComponent,
    IvCardComponent,
    IvSelectComponent,
    ListSkeletonComponent,
    EmptyStateComponent,
    SurfaceCardComponent,
  ],
  styleUrl: '../_shared/composite-patterns.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './financial-obligation-list.component.html',
})
export class FinancialObligationListComponent {
  obligations = input.required<FinancialObligation[]>();
  totalRecords = input.required<number>();
  first = input.required<number>();
  pageSize = input.required<number>();
  isListLoading = input.required<boolean>();
  entityPlural = input.required<string>();
  partyLabel = input.required<string>();
  sourceLabel = input.required<string>();
  sourceDisplayKey = input.required<'purchaseNumber' | 'orderNumber'>();
  viewLabel = input('View Details');
  pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);
  currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  readonly skeletonColumns = DEFAULT_LIST_SKELETON_COLUMNS;

  viewObligation = output<FinancialObligation>();
  pageChange = output<PaginatorPageEvent>();
  clearFilters = output<void>();

  protected readonly arrowRightIcon = ArrowRight;
  protected readonly fileIcon = FileText;
  protected readonly firstPageIcon = ChevronsLeft;
  protected readonly prevPageIcon = ChevronLeft;
  protected readonly nextPageIcon = ChevronRight;
  protected readonly lastPageIcon = ChevronsRight;

  protected readonly pageSizeSelectOptions = computed<readonly IvSelectOption<number>[]>(() =>
    this.pageSizeOptions().map((optionSize) => ({
      label: String(optionSize),
      value: optionSize,
    })),
  );

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.totalRecords() / Math.max(1, this.pageSize()))),
  );

  protected readonly currentPage = computed(() => {
    const safeRows = Math.max(1, this.pageSize());
    return Math.min(this.totalPages() - 1, Math.max(0, Math.floor(this.first() / safeRows)));
  });

  protected readonly visiblePages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const windowSize = 5;
    let startPage = Math.max(0, current - Math.floor(windowSize / 2));
    const endPage = Math.min(total - 1, startPage + windowSize - 1);
    startPage = Math.max(0, endPage - windowSize + 1);

    const pages: number[] = [];
    for (let pageNumber = startPage; pageNumber <= endPage; pageNumber += 1) {
      pages.push(pageNumber);
    }
    return pages;
  });

  statusLabel(status: FinancialObligationStatus): string {
    return financialObligationStatusLabel(status);
  }

  statusPillClass(status: FinancialObligationStatus): string {
    const severity = financialObligationStatusSeverity(status) ?? 'secondary';
    return `iv-status-pill iv-status-pill--${severity}`;
  }

  sourceDisplay(obligation: FinancialObligation): string {
    const source = obligation.source;
    return (
      (this.sourceDisplayKey() === 'purchaseNumber'
        ? source?.purchaseNumber
        : source?.orderNumber) ?? obligation.sourceId
    );
  }

  goToPage(targetPage: number): void {
    const clampedPage = Math.min(Math.max(0, targetPage), this.totalPages() - 1);
    const rows = Math.max(1, this.pageSize());
    this.pageChange.emit({
      first: clampedPage * rows,
      rows,
      page: clampedPage,
      pageCount: this.totalPages(),
      totalRecords: this.totalRecords(),
    });
  }

  onRowsPerPageChange(nextRows: number | readonly number[] | null | undefined): void {
    if (typeof nextRows !== 'number' || nextRows <= 0) {
      return;
    }
    const pageCount = Math.max(1, Math.ceil(this.totalRecords() / nextRows));
    this.pageChange.emit({
      first: 0,
      rows: nextRows,
      page: 0,
      pageCount,
      totalRecords: this.totalRecords(),
    });
  }
}
