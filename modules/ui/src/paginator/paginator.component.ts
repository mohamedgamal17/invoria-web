import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  input,
  output,
  TemplateRef,
  ViewEncapsulation,
} from '@angular/core';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-angular';
import { IvButtonComponent } from '../button';
import { IvBaseComponent } from '../common';
import { IvSelectComponent, type IvSelectOption } from '../forms';
import type { IvPaginatorPageEvent, IvPaginatorSummaryTemplateContext } from './paginator.types';

const DEFAULT_ROWS_PER_PAGE_OPTIONS: readonly number[] = [25, 50, 100, 200];

/**
 * Generic pagination control (`iv-paginator`) composing `iv-button` and `iv-select`.
 * Emits `IvPaginatorPageEvent` on page or rows-per-page changes.
 */
@Component({
  selector: 'iv-paginator',
  standalone: true,
  imports: [NgTemplateOutlet, IvButtonComponent, IvSelectComponent],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'iv-paginator-host',
  },
})
export class IvPaginatorComponent extends IvBaseComponent {
  first = input<number>(0);
  rows = input<number>(25);
  totalRecords = input<number>(0);
  rowsPerPageOptions = input<readonly number[]>(DEFAULT_ROWS_PER_PAGE_OPTIONS);
  maxVisiblePages = input<number>(5);
  showRowsPerPage = input<boolean>(true);
  showSummary = input<boolean>(true);
  disabled = input<boolean>(false);

  summaryTemplate = input<TemplateRef<IvPaginatorSummaryTemplateContext> | null>(null);

  pageChange = output<IvPaginatorPageEvent>();

  private readonly projectedSummaryTemplate =
    contentChild<TemplateRef<IvPaginatorSummaryTemplateContext>>('summary');

  protected readonly firstIcon = ChevronsLeft;
  protected readonly prevIcon = ChevronLeft;
  protected readonly nextIcon = ChevronRight;
  protected readonly lastIcon = ChevronsRight;

  protected readonly effectiveSummaryTemplate = computed(
    () => this.summaryTemplate() ?? this.projectedSummaryTemplate() ?? null,
  );

  protected readonly normalizedRows = computed(() => {
    const rawRows = this.rows();
    return Number.isFinite(rawRows) && rawRows > 0 ? Math.floor(rawRows) : 25;
  });

  protected readonly normalizedTotal = computed(() => {
    const rawTotal = this.totalRecords();
    return Number.isFinite(rawTotal) && rawTotal > 0 ? Math.floor(rawTotal) : 0;
  });

  protected readonly pageCount = computed(() => {
    const total = this.normalizedTotal();
    if (total === 0) {
      return 0;
    }
    return Math.ceil(total / this.normalizedRows());
  });

  protected readonly currentPage = computed(() => {
    const count = this.pageCount();
    if (count === 0) {
      return 0;
    }
    const rawFirst = Math.max(0, Math.floor(this.first()));
    const pageIndex = Math.floor(rawFirst / this.normalizedRows());
    return Math.min(pageIndex, count - 1);
  });

  protected readonly displayRangeStart = computed(() => {
    if (this.normalizedTotal() === 0) {
      return 0;
    }
    return this.currentPage() * this.normalizedRows() + 1;
  });

  protected readonly displayRangeEnd = computed(() => {
    const total = this.normalizedTotal();
    if (total === 0) {
      return 0;
    }
    return Math.min((this.currentPage() + 1) * this.normalizedRows(), total);
  });

  protected readonly summaryContext = computed<IvPaginatorSummaryTemplateContext>(() => ({
    first: this.displayRangeStart(),
    last: this.displayRangeEnd(),
    totalRecords: this.normalizedTotal(),
    page: this.currentPage(),
    pageCount: this.pageCount(),
  }));

  protected readonly canGoPrevious = computed(
    () => !this.disabled() && this.pageCount() > 0 && this.currentPage() > 0,
  );

  protected readonly canGoNext = computed(
    () => !this.disabled() && this.pageCount() > 0 && this.currentPage() < this.pageCount() - 1,
  );

  protected readonly visiblePageIndices = computed<readonly number[]>(() => {
    const totalPages = this.pageCount();
    if (totalPages <= 0) {
      return [];
    }

    const maxVisible = Math.max(1, Math.floor(this.maxVisiblePages()));
    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, index) => index);
    }

    const active = this.currentPage();
    const halfWindow = Math.floor(maxVisible / 2);
    let startPage = Math.max(0, active - halfWindow);
    let endPage = startPage + maxVisible - 1;

    if (endPage >= totalPages) {
      endPage = totalPages - 1;
      startPage = Math.max(0, endPage - maxVisible + 1);
    }

    const pages: number[] = [];
    for (let index = startPage; index <= endPage; index += 1) {
      pages.push(index);
    }
    return pages;
  });

  protected readonly rowsPerPageSelectOptions = computed<readonly IvSelectOption<number>[]>(() => {
    const rawOptions = this.rowsPerPageOptions().filter(
      (optionValue) => Number.isFinite(optionValue) && optionValue > 0,
    );
    const activeRows = this.normalizedRows();
    const uniqueValues = new Set<number>(rawOptions);
    if (rawOptions.length > 0 && !uniqueValues.has(activeRows)) {
      uniqueValues.add(activeRows);
    }

    return Array.from(uniqueValues)
      .sort((left, right) => left - right)
      .map((optionValue) => ({
        label: String(optionValue),
        value: optionValue,
      }));
  });

  protected readonly paginatorClasses = computed(() => {
    const classes = ['iv-paginator'];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected goToPage(targetPage: number): void {
    if (this.disabled() || this.pageCount() === 0) {
      return;
    }

    const clampedPage = Math.min(Math.max(targetPage, 0), this.pageCount() - 1);
    if (clampedPage === this.currentPage()) {
      return;
    }

    const rows = this.normalizedRows();
    this.pageChange.emit({
      first: clampedPage * rows,
      rows,
      page: clampedPage,
      pageCount: this.pageCount(),
      totalRecords: this.normalizedTotal(),
    });
  }

  protected onRowsSelectionChange(nextValue: number | readonly number[] | null): void {
    if (typeof nextValue !== 'number' || nextValue <= 0 || nextValue === this.normalizedRows()) {
      return;
    }
    const total = this.normalizedTotal();
    const nextPageCount = total === 0 ? 0 : Math.ceil(total / nextValue);
    this.pageChange.emit({
      first: 0,
      rows: nextValue,
      page: 0,
      pageCount: nextPageCount,
      totalRecords: total,
    });
  }
}
