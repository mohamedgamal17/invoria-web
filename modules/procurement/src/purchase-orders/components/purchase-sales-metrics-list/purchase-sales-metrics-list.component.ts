import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { Inbox, LucideAngularModule } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_PAGINATOR_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_TABLE_COMPONENTS,
  type IvPaginatorPageEvent,
} from '@invoria/ui';
import {
  COMPACT_PAGE_SIZE_OPTIONS,
  DEFAULT_CURRENCY_CODE,
  formatPeriodLabel,
  ReportPeriod,
  type PaginatorPageEvent,
} from '@invoria/utils';
import type { PurchaseSalesReportPeriod } from '@invoria/procurement/purchase-orders/models/purchase-order-report.entity';

@Component({
  selector: 'app-purchase-sales-metrics-list',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    IV_PAGINATOR_COMPONENTS,
    IV_SKELETON_COMPONENTS,
    IV_TABLE_COMPONENTS,
  ],
  templateUrl: './purchase-sales-metrics-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseSalesMetricsListComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  readonly ReportPeriod = ReportPeriod;

  rows = input<PurchaseSalesReportPeriod[]>([]);
  totalRecords = input(0);
  first = input(0);
  pageSize = input(10);
  pageSizeOptions = input(COMPACT_PAGE_SIZE_OPTIONS);
  loading = input(false);
  selectedPeriod = input<ReportPeriod>(ReportPeriod.Daily);

  pageChange = output<PaginatorPageEvent>();
  clearFilters = output<void>();

  protected readonly inboxIcon = Inbox;

  readonly skeletonRows = computed(() =>
    Array.from({ length: this.pageSize() }, (_, index) => index),
  );

  formatPeriod(dateIso: string): string {
    return formatPeriodLabel(dateIso, this.selectedPeriod());
  }

  protected onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
      pageCount: event.pageCount,
    });
  }
}
