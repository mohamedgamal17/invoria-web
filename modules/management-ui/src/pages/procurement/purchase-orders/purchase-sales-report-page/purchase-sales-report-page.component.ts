import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, ActivatedRoute } from '@angular/router';
import { catchError, of } from 'rxjs';

import {
  IV_BUTTON_COMPONENTS,
  IV_CHART_CARD_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_PAGE_HEADER_COMPONENTS,
  IV_SELECT_COMPONENTS,
  IV_STAT_CARD_COMPONENTS,
  IvToastService,
} from '@invoria/ui';
import { formatCurrency, formatNumber } from '@invoria/utils';
import { PurchaseOrdersApiService } from '@invoria/procurement/purchase-orders/services/purchase-orders-api.service';
import {
  REPORT_SERIES_PERIOD_OPTIONS,
  ReportPeriod
} from '@invoria/utils';
import type { ReportOverview } from '@invoria/utils';
import type { PurchaseSalesReportPeriod } from '@invoria/procurement/purchase-orders/models/purchase-order-report.entity';
import { ECHARTS_PALETTE, formatPeriodLabel } from '@invoria/utils';
import type { EChartsCoreOption } from 'echarts/core';
import { presentApiError } from '@invoria/core';
import {
  Calendar,
  CalendarRange,
  Clock,
  DollarSign,
  LucideAngularModule,
  Receipt,
  Table,
  TrendingUp,
  Wallet,
} from 'lucide-angular';

@Component({
  selector: 'app-purchase-sales-report-page',
  standalone: true,
  imports: [
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CHART_CARD_COMPONENTS,
    IV_LISTBOX_COMPONENTS,
    IV_PAGE_HEADER_COMPONENTS,
    IV_SELECT_COMPONENTS,
    IV_STAT_CARD_COMPONENTS,
  ],
  templateUrl: './purchase-sales-report-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PurchaseSalesReportPageComponent implements OnInit {
  private readonly purchaseOrdersApi = inject(PurchaseOrdersApiService);
  private readonly toastService = inject(IvToastService);
  protected readonly tableIcon = Table;
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  readonly ReportPeriod = ReportPeriod;
  readonly periodOptions = REPORT_SERIES_PERIOD_OPTIONS;

  // Icons
  readonly totalIcon = DollarSign;
  readonly subTotalIcon = Wallet;
  readonly taxIcon = Receipt;
  readonly discountIcon = TrendingUp;

  // Hints section icons — temporal distinction (mirrors order reports)
  readonly todayIcon = Calendar;
  readonly monthIcon = CalendarRange;
  readonly yearIcon = Clock;

  readonly selectedPeriod = signal<ReportPeriod>(ReportPeriod.Daily);

  readonly isOverviewLoading = signal(true);

  // Per-period metrics cache — successful loads only, per docs/architecture/overview.md local signal pattern.
  // Mirrors productSearchCache Map precedent and order-sales-report-page.
  private readonly metricsCache = signal<Map<ReportPeriod, PurchaseSalesReportPeriod[]>>(new Map());
  private readonly metricsLoadingSet = signal<Set<ReportPeriod>>(new Set());

  readonly isMetricsLoading = computed(() => this.metricsLoadingSet().has(this.selectedPeriod()));
  readonly overview = signal<ReportOverview<PurchaseSalesReportPeriod> | null>(null);
  readonly series = computed<PurchaseSalesReportPeriod[]>(() => this.metricsCache().get(this.selectedPeriod()) ?? []);

  // KPIs — allTime
  readonly kpiAllTimeTotal = computed(() => this.overview()?.allTime.totalAmount ?? null);
  readonly kpiAllTimeSubTotal = computed(() => this.overview()?.allTime.subTotal ?? null);
  readonly kpiAllTimeTax = computed(() => this.overview()?.allTime.taxAmount ?? null);
  readonly kpiAllTimeDiscount = computed(() => this.overview()?.allTime.discountAmount ?? null);

  readonly chartOptions = computed<EChartsCoreOption | null>(() => {
    const data = this.series();
    if (!data.length) return null;
    const chronological = [...data].reverse();
    const period = this.selectedPeriod();
    const labels = chronological.map((point) => formatPeriodLabel(point.date, period));
    return {
      tooltip: { trigger: 'axis' },
      legend: { data: ['Total', 'Subtotal', 'Tax', 'Discount'], bottom: 0, textStyle: { fontSize: 11 } },
      grid: { left: 16, right: 16, top: 16, bottom: 36, containLabel: true },
      xAxis: {
        type: 'category',
        data: labels,
        boundaryGap: true,
        axisLabel: { fontSize: 10, rotate: 18 }
      },
      yAxis: { type: 'value', axisLabel: { fontSize: 10 } },
      series: [
        {
          name: 'Total',
          type: 'bar',
          barMaxWidth: 28,
          itemStyle: { borderRadius: [6, 6, 0, 0] },
          data: chronological.map((point) => point.totalAmount)
        },
        {
          name: 'Subtotal',
          type: 'bar',
          barMaxWidth: 28,
          itemStyle: { borderRadius: [6, 6, 0, 0], opacity: 0.85 },
          data: chronological.map((point) => point.subTotal)
        },
        {
          name: 'Tax',
          type: 'bar',
          barMaxWidth: 28,
          itemStyle: { borderRadius: [6, 6, 0, 0], opacity: 0.85 },
          data: chronological.map((point) => point.taxAmount)
        },
        {
          name: 'Discount',
          type: 'bar',
          barMaxWidth: 28,
          itemStyle: { borderRadius: [6, 6, 0, 0], opacity: 0.55 },
          data: chronological.map((point) => point.discountAmount)
        }
      ],
      color: [ECHARTS_PALETTE.info, ECHARTS_PALETTE.success, ECHARTS_PALETTE.warning, ECHARTS_PALETTE.danger]
    };
  });

  ngOnInit(): void {
    this.loadOverview();
    this.ensureMetrics(this.selectedPeriod());
  }

  onPeriodChange(period: ReportPeriod | readonly ReportPeriod[] | null): void {
    const resolved = Array.isArray(period) ? period[0] : period;
    if (resolved == null) return;
    const prev = this.selectedPeriod();
    if (prev === resolved && this.metricsCache().has(resolved)) return;
    this.selectedPeriod.set(resolved);
    this.ensureMetrics(resolved);
  }

  refresh(): void {
    this.loadOverview();
    // Invalidate current period only so next ensureMetrics re-fetches; successful cache stays for other periods
    this.metricsCache.update((current) => {
      const next = new Map(current);
      next.delete(this.selectedPeriod());
      return next;
    });
    this.ensureMetrics(this.selectedPeriod());
  }

  goToMetrics(): void {
    void this.router.navigate(['metrics'], {
      relativeTo: this.route,
      queryParams: { period: this.selectedPeriod() },
      queryParamsHandling: 'merge'
    });
  }

  readonly formatCurrency = formatCurrency;

  readonly formatNumber = formatNumber;

  private loadOverview(): void {
    this.isOverviewLoading.set(true);
    this.purchaseOrdersApi
      .getPurchaseSalesReportOverview()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        catchError((error) => {
          this.handleError(error);
          return of(null);
        })
      )
      .subscribe({
        next: (response) => {
          if (response?.isSuccess && response.result) {
            this.overview.set(response.result);
          }
          this.isOverviewLoading.set(false);
        },
        error: (error) => {
          this.handleError(error);
          this.isOverviewLoading.set(false);
        }
      });
  }

  private ensureMetrics(period: ReportPeriod): void {
    if (this.metricsCache().has(period)) return;
    if (this.metricsLoadingSet().has(period)) return;

    this.metricsLoadingSet.update((current) => new Set(current).add(period));
    const metricsRequest = { period: period, skip: 0, length: 14 } as const;

    this.purchaseOrdersApi
      .listPurchaseSalesReportMetrics(metricsRequest)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        catchError((error) => {
          this.handleError(error);
          return of(null);
        })
      )
      .subscribe({
        next: (response) => {
          if (response?.isSuccess && response.result) {
            const copy = [...(response.result.data ?? [])];
            this.metricsCache.update((current) => new Map(current).set(period, copy));
          } else {
            if (response && !response.isSuccess) this.handleError(response.error);
            // Do not cache error/empty — allows retry on next selection per spec
          }
          this.metricsLoadingSet.update((current) => {
            const next = new Set(current);
            next.delete(period);
            return next;
          });
        },
        error: (error) => {
          this.handleError(error);
          this.metricsLoadingSet.update((current) => {
            const next = new Set(current);
            next.delete(period);
            return next;
          });
        }
      });
  }

  private handleError(error: unknown): void {
    const presentation = presentApiError(error);
    if (presentation.toast.severity === 'warn') {
      this.toastService.warning(presentation.toast.detail, presentation.toast.summary);
    } else {
      this.toastService.error(presentation.toast.detail, presentation.toast.summary);
    }
  }
}
