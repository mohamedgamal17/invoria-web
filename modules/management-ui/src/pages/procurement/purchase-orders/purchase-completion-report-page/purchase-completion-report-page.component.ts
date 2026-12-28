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
import type { PurchaseCompletionReportPeriod } from '@invoria/procurement/purchase-orders/models/purchase-order-report.entity';
import { ECHARTS_PALETTE, formatPeriodLabel } from '@invoria/utils';
import type { EChartsCoreOption } from 'echarts/core';
import { presentApiError } from '@invoria/core';
import {
  Calendar,
  CalendarRange,
  CheckCircle2,
  Clock,
  LucideAngularModule,
  PackageCheck,
  Table,
} from 'lucide-angular';

@Component({
  selector: 'app-purchase-completion-report-page',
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
  templateUrl: './purchase-completion-report-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PurchaseCompletionReportPageComponent implements OnInit {
  private readonly purchaseOrdersApi = inject(PurchaseOrdersApiService);
  private readonly toastService = inject(IvToastService);
  protected readonly tableIcon = Table;
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  readonly ReportPeriod = ReportPeriod;
  readonly periodOptions = REPORT_SERIES_PERIOD_OPTIONS;

  // Icons — completion semantics
  readonly allTimeIcon = PackageCheck;
  readonly todayCountIcon = CheckCircle2;
  readonly growthIcon = CheckCircle2;

  readonly todayIcon = Calendar;
  readonly monthIcon = CalendarRange;
  readonly yearIcon = Clock;

  readonly selectedPeriod = signal<ReportPeriod>(ReportPeriod.Daily);

  readonly isOverviewLoading = signal(true);

  private readonly metricsCache = signal<Map<ReportPeriod, PurchaseCompletionReportPeriod[]>>(new Map());
  private readonly metricsLoadingSet = signal<Set<ReportPeriod>>(new Set());

  readonly isMetricsLoading = computed(() => this.metricsLoadingSet().has(this.selectedPeriod()));
  readonly overview = signal<ReportOverview<PurchaseCompletionReportPeriod> | null>(null);
  readonly series = computed<PurchaseCompletionReportPeriod[]>(() => this.metricsCache().get(this.selectedPeriod()) ?? []);

  readonly kpiAllTimeCount = computed(() => this.overview()?.allTime.totalCount ?? null);
  readonly kpiTodayCount = computed(() => this.overview()?.thisDay.totalCount ?? null);
  readonly kpiMonthCount = computed(() => this.overview()?.thisMonth.totalCount ?? null);
  readonly kpiYearCount = computed(() => this.overview()?.thisYear.totalCount ?? null);

  readonly chartOptions = computed<EChartsCoreOption | null>(() => {
    const data = this.series();
    if (!data.length) return null;
    const chronological = [...data].reverse();
    const period = this.selectedPeriod();
    const labels = chronological.map((point) => formatPeriodLabel(point.date, period));
    return {
      tooltip: { trigger: 'axis' },
      legend: { data: ['Completed orders'], bottom: 0, textStyle: { fontSize: 11 } },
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
          name: 'Completed orders',
          type: 'bar',
          barMaxWidth: 32,
          itemStyle: { borderRadius: [6, 6, 0, 0] },
          data: chronological.map((point) => point.totalCount)
        }
      ],
      color: [ECHARTS_PALETTE.success]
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

  readonly formatNumber = formatNumber;

  private loadOverview(): void {
    this.isOverviewLoading.set(true);
    this.purchaseOrdersApi
      .getPurchaseCompletionReportOverview()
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
      .listPurchaseCompletionReportMetrics(metricsRequest)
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
