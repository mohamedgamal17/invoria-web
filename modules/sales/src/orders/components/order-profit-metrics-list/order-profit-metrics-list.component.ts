import { DatePipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { Inbox, LucideAngularModule } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IvPaginatorComponent,
  IvSkeletonComponent,
  type IvPaginatorPageEvent,
} from '@invoria/ui';
import {
  COMPACT_PAGE_SIZE_OPTIONS,
  DEFAULT_CURRENCY_CODE,
  formatPeriodLabel,
  ReportPeriod,
  type PaginatorPageEvent,
} from '@invoria/utils';
import type { OrderSalesProfitReportPeriod } from '@invoria/sales/orders/models/order-report.entity';

@Component({
  selector: 'app-order-profit-metrics-list',
  standalone: true,
  imports: [
    DatePipe,
    DecimalPipe,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    IV_TABLE_COMPONENTS,
    IvPaginatorComponent,
    IvSkeletonComponent,
  ],
  templateUrl: './order-profit-metrics-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderProfitMetricsListComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  protected readonly inboxIcon = Inbox;
  readonly ReportPeriod = ReportPeriod;

  readonly rows = input<OrderSalesProfitReportPeriod[]>([]);
  readonly totalRecords = input(0);
  readonly first = input(0);
  readonly pageSize = input(10);
  readonly pageSizeOptions = input(COMPACT_PAGE_SIZE_OPTIONS);
  readonly loading = input(false);
  readonly selectedPeriod = input<ReportPeriod>(ReportPeriod.Daily);

  readonly pageChange = output<PaginatorPageEvent>();
  readonly clearFilters = output<void>();

  readonly skeletonRows = computed(() => {
    const count = Math.min(Math.max(this.pageSize(), 3), 8);
    return Array.from({ length: count }, (_, rowIndex) => rowIndex);
  });

  formatPeriod(dateIso: string): string {
    return formatPeriodLabel(dateIso, this.selectedPeriod());
  }

  protected onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
    });
  }
}
