import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, linkedSignal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { BarChart3, LucideAngularModule } from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_PAGE_HEADER_COMPONENTS,
  IvToastService,
} from '@invoria/ui';
import { ReportPeriodFilterPanelComponent } from '../../../../shared/report-period-filter-panel/report-period-filter-panel.component';
import { PurchaseOrdersApiService } from '@invoria/procurement/purchase-orders/services/purchase-orders-api.service';
import { REPORT_SERIES_PERIODS, ReportPeriod } from '@invoria/utils';
import type { PurchaseCompletionReportPeriod } from '@invoria/procurement/purchase-orders/models/purchase-order-report.entity';
import type { ListPurchaseCompletionReportRequest } from '@invoria/procurement/purchase-orders/models/list-purchase-order-report.request';
import type { PagingInfo } from '@invoria/core';
import { presentApiError } from '@invoria/core';
import { PaginationService } from '@invoria/utils';
import {
  COMPACT_PAGE_SIZE_OPTIONS,
  type PaginatorPageEvent,
} from '@invoria/utils';
import type { ReportPeriodFilters } from '@invoria/utils';
import { PurchaseCompletionMetricsListComponent } from '@invoria/procurement/purchase-orders/components/purchase-completion-metrics-list/purchase-completion-metrics-list.component';

const EMPTY_COMPLETION_TUPLE: [PurchaseCompletionReportPeriod[], PagingInfo] = [
  [],
  { length: 0, skip: 0, totalCount: 0 },
];

const REPORT_PERIOD_VALUES = Object.values(ReportPeriod).filter(
  (value): value is number => typeof value === 'number',
);

function parsePeriodParam(raw: string | null): ReportPeriod | null {
  if (!raw) return null;
  const parsedPeriod = parseInt(raw, 10);
  return REPORT_PERIOD_VALUES.includes(parsedPeriod) &&
    REPORT_SERIES_PERIODS.includes(parsedPeriod as ReportPeriod)
    ? (parsedPeriod as ReportPeriod)
    : null;
}

@Component({
  selector: 'app-purchase-completion-metrics-page',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_PAGE_HEADER_COMPONENTS,
    ReportPeriodFilterPanelComponent,
    PurchaseCompletionMetricsListComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './purchase-completion-metrics-page.component.html',
})
export class PurchaseCompletionMetricsPageComponent {
  readonly pageSizeOptions = COMPACT_PAGE_SIZE_OPTIONS;

  private readonly pagination = inject(PaginationService);
  private readonly purchaseOrdersApi = inject(PurchaseOrdersApiService);
  private readonly toastService = inject(IvToastService);
  protected readonly chartIcon = BarChart3;
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly ReportPeriod = ReportPeriod;

  private readonly periodFromRoute = toSignal(
    this.route.queryParamMap.pipe(
      map((paramMap) => parsePeriodParam(paramMap.get('period')) ?? ReportPeriod.Daily),
    ),
    { initialValue: ReportPeriod.Daily },
  );

  readonly selectedPeriod = computed(() => this.periodFromRoute());

  private readonly pageFromRoute = toSignal(
    this.route.queryParamMap.pipe(
      map((paramMap) => {
        const raw = paramMap.get('page');
        const pageNumber = raw ? parseInt(raw, 10) : 1;
        return Number.isFinite(pageNumber) && pageNumber >= 1 ? pageNumber : 1;
      }),
    ),
    { initialValue: 1 },
  );

  readonly pageSize = toSignal(
    this.route.queryParamMap.pipe(
      map((paramMap) => this.pagination.pageSizeFromQuery(Number(paramMap.get('pageSize')))),
    ),
    { initialValue: 25 },
  );

  readonly pageIndex = computed(() => Math.max(0, this.pageFromRoute() - 1));
  readonly first = computed(() => this.pageIndex() * this.pageSize());

  readonly listRequest = computed(
    (): ListPurchaseCompletionReportRequest => ({
      period: this.selectedPeriod(),
      skip: this.pageIndex() * this.pageSize(),
      length: this.pageSize(),
    }),
  );

  readonly metricsResource = rxResource<
    [PurchaseCompletionReportPeriod[], PagingInfo],
    ListPurchaseCompletionReportRequest
  >({
    params: () => this.listRequest(),
    defaultValue: EMPTY_COMPLETION_TUPLE,
    stream: ({ params }) =>
      this.purchaseOrdersApi.listPurchaseCompletionReportMetrics(params).pipe(
        map((response) => {
          if (!response.isSuccess || !response.result) {
            this.showApiError(response.error);
            return EMPTY_COMPLETION_TUPLE;
          }
          return [response.result.data, response.result.info] as [
            PurchaseCompletionReportPeriod[],
            PagingInfo,
          ];
        }),
        catchError((error: unknown) => {
          this.showApiError(error);
          return of(EMPTY_COMPLETION_TUPLE);
        }),
      ),
  });

  readonly displayRows = linkedSignal({
    source: () => this.metricsLinkSource(),
    computation: (source) => [...source.rows],
  });

  readonly displayPaging = linkedSignal({
    source: () => this.metricsLinkSource(),
    computation: (source) => ({ ...source.paging }),
  });

  onFiltersChange(filters: ReportPeriodFilters): void {
    if (filters.period === this.selectedPeriod()) return;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { period: filters.period, page: 1 },
      queryParamsHandling: 'merge',
    });
  }

  onClearFilters(): void {
    if (this.selectedPeriod() === ReportPeriod.Daily) return;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { period: ReportPeriod.Daily, page: 1 },
      queryParamsHandling: 'merge',
    });
  }

  onPageChange(event: PaginatorPageEvent): void {
    const firstEvt = event.first ?? 0;
    const rows = event.rows ?? this.pageSize();
    const newPageIndex =
      event.page !== undefined ? event.page : Math.floor(firstEvt / Math.max(rows, 1));
    if (this.pageIndex() !== newPageIndex || this.pageSize() !== rows) {
      const isManualPageChange = this.pageIndex() !== newPageIndex;
      void this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { page: newPageIndex + 1, pageSize: rows },
        queryParamsHandling: 'merge',
      });
      if (isManualPageChange) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  goToCharts(): void {
    void this.router.navigate(['../'], {
      relativeTo: this.route,
      queryParams: { period: this.selectedPeriod() },
      queryParamsHandling: 'merge',
    });
  }

  private metricsLinkSource(): {
    request: ListPurchaseCompletionReportRequest;
    rows: PurchaseCompletionReportPeriod[];
    paging: PagingInfo;
  } {
    const [rows, paging] = this.metricsResource.value();
    return { request: this.listRequest(), rows, paging };
  }

  private showApiError(error: unknown): void {
    const presentation = presentApiError(error);
    if (presentation.toast.severity === 'warn') {
      this.toastService.warning(presentation.toast.detail, presentation.toast.summary);
    } else {
      this.toastService.error(presentation.toast.detail, presentation.toast.summary);
    }
    if (presentation.routeTarget) void this.router.navigate([presentation.routeTarget]);
  }
}
