---
name: report-page-scaffold
description: Use when creating or modifying any reports/<feat> page (Sales/Profit report or metrics scaffolds) — required files, models, KPI/overview pattern, per-period metrics cache, chart-card period selector contract, routing/sidebar placement, sales-vs-profit diffs, and anti-patterns for report pages.
compatibility: Invoria Web (Angular 21, echarts 6, ngx-echarts 22)
---

# Report page scaffold (canonical checklist for `reports/<feat>` pages)

Sales and Profit report pages are the reference scaffolds (identical layout, differ only in
entity/KPI semantics and chart type). Complements `docs/architecture/overview.md` and the
`charts` skill.

## 1) Reference scaffold

Duplicate `order-sales-report-page` or `order-profit-report-page`.

## 2) Required files

```
modules/management-ui/src/pages/<domain>/<area>/order-<feat>-report-page/   // .ts + .html (smart page) — source of truth
modules/management-ui/src/pages/<domain>/<area>/order-<feat>-metrics-page/  // table page — rxResource + URL queryParams (period/page/pageSize)
modules/management-ui/src/pages/<domain>/<area>/components/<feat>-metrics-filter-panel|list/
modules/ui/src/chart-card/                                      // shared ECharts wrapper (`<iv-chart-card>`)
modules/ui/src/stat-card/                                       // shared KPI display (`<iv-stat-card>`)
modules/ui/src/page-header/                                     // composable header (no controls projection for reports)
modules/utils/src/utils/format.ts                               // formatCurrency / formatNumber (`@invoria/utils`)
modules/utils/src/models/currency.ts                            // DEFAULT_CURRENCY_CODE = 'EGP' (`@invoria/utils`)
```

## 3) Models and constants

- `@invoria/utils`: `enum ReportPeriod { Daily=5, Monthly=10, Yearly=15, AllTime=20 }`, `REPORT_PERIOD_LABELS`, `REPORT_SERIES_PERIODS = [Daily, Monthly, Yearly]`
- `@invoria/utils`: `interface ReportOverview<T> { thisDay, thisMonth, thisYear, allTime: T }`
- `@invoria/utils` (`modules/utils/src/charts/echarts-presets.ts`): `ECHARTS_PALETTE`, `ECHARTS_GRID_COMPACT`, `formatPeriodLabel(iso, period)` — use for all period labels
- `@invoria/utils`: `PagingQueryRequest` `{skip,length}`

## 4) Component contract (TS)

```ts
import {
  IV_CHART_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_PAGE_HEADER_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_STAT_CARD_COMPONENTS,
} from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE, ECHARTS_GRID_COMPACT, ECHARTS_PALETTE, REPORT_SERIES_PERIODS, ReportPeriod, formatCurrency, formatNumber } from '@invoria/utils';

@Component({
  selector: 'app-order-<feat>-report-page',
  standalone: true,
  imports: [ToastModule, IV_CHART_CARD_COMPONENTS, IV_EMPTY_STATE_COMPONENTS, IV_PAGE_HEADER_COMPONENTS, IV_SKELETON_COMPONENTS, IV_STAT_CARD_COMPONENTS],
  providers: [MessageService],
  templateUrl: './...html'
})
export class Order<Feat>ReportPageComponent implements OnInit {
  private readonly api = inject(OrdersApiService);
  private readonly messageService = inject(MessageService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly formatCurrency = formatCurrency;
  readonly formatNumber = formatNumber;

  readonly periodOptions = REPORT_SERIES_PERIODS.map((value) => ({ label: REPORT_PERIOD_LABELS[value], value }));
  readonly selectedPeriod = signal<ReportPeriod>(ReportPeriod.Daily);
  readonly isOverviewLoading = signal(true);
  // Per-period cache — success only (matches productSearchCache precedent)
  private readonly metricsCache = signal<Map<ReportPeriod, Dto[]>>(new Map());
  private readonly metricsLoadingSet = signal<Set<ReportPeriod>>(new Set());
  readonly isMetricsLoading = computed(() => this.metricsLoadingSet().has(this.selectedPeriod()));
  readonly overview = signal<ReportOverview<Dto> | null>(null);
  readonly series = computed<Dto[]>(() => this.metricsCache().get(this.selectedPeriod()) ?? []);
  // KPIs derived from overview().allTime
  readonly kpiAllTime* = computed(() => this.overview()?.allTime.total* ?? null);
  readonly chartOptions = computed<EChartsCoreOption | null>(() => {
    const data = this.series(); if (!data.length) return null;
    const chronological = [...data].reverse(); // API returns most-recent first
    const labels = chronological.map((point) => formatPeriodLabel(point.date, this.selectedPeriod()));
    return { tooltip:{trigger:'axis'}, legend:{data:[...], bottom:0}, grid:{left:16,right:16,top:16,bottom:36,containLabel:true},
             xAxis:{type:'category', data:labels}, yAxis:{type:'value'}, series:[...], color:[ECHARTS_PALETTE.*] };
  });

  ngOnInit(){ this.loadOverview(); this.ensureMetrics(this.selectedPeriod()); }
  onPeriodChange(period){ if(this.selectedPeriod()===period && this.metricsCache().has(period)) return; this.selectedPeriod.set(period); this.ensureMetrics(period); }
  refresh(){ this.loadOverview(); this.metricsCache.update((mapCache) => { const next = new Map(mapCache); next.delete(this.selectedPeriod()); return next;}); this.ensureMetrics(this.selectedPeriod()); }
  goToMetrics(){ void this.router.navigate(['metrics'], { relativeTo:this.route, queryParams:{period:this.selectedPeriod()}, queryParamsHandling:'merge'}); }

  private ensureMetrics(period:ReportPeriod){
    if(this.metricsCache.has(period)||this.metricsLoadingSet.has(period)) return;
    this.metricsLoadingSet.update((loadingSet) => new Set(loadingSet).add(period));
    const request={period, skip:0, length:14} as const;
    this.api.list<Feat>ReportMetrics(request).pipe(catchError((error) => { this.handleError(error); return of(null)}))
      .subscribe({ next:result=>{ if(result?.isSuccess&&result.result){ const copy=[...(result.result.data??[])]; this.metricsCache.update((mapCache) => new Map(mapCache).set(period, copy)); } else if(result&&!result.isSuccess) this.handleError(result.error); /* do not cache error */ this.metricsLoadingSet.update((loadingSet) => { const next=new Set(loadingSet); next.delete(period); return next;})},
                 error:err=>{ this.handleError(err); this.metricsLoadingSet.update((loadingSet) => { const next=new Set(loadingSet); next.delete(period); return next;})}});
  }
  private handleError(error:unknown){ const presented=presentApiError(error); this.messageService.add(presented.toast); if(presented.routeTarget) void this.router.navigate([presented.routeTarget]); }
}
```

Rules: `length:14` fixed; cache only on `isSuccess && result`; **never cache error**;
swallow duplicate in-flight via `metricsLoadingSet`. (Naming per `ts-naming-conventions`.)

**Formatting is shared, not local**: expose `readonly formatCurrency = formatCurrency;` /
`readonly formatNumber = formatNumber;` from `@invoria/utils`. Do not write an inline
`new Intl.NumberFormat(...)`, do not pass a currency literal — `formatCurrency(value)` defaults
to `DEFAULT_CURRENCY_CODE` (`EGP`).

## 5) HTML order and classes

```html
<p-toast/>
<section class="space-y-8">
  <iv-page-header>
    <iv-page-header-title>X report</iv-page-header-title>
    <iv-page-header-description>… Daily / Monthly / Yearly aggregation.</iv-page-header-description>
    <iv-page-header-eyebrow>Ordering · Reports</iv-page-header-eyebrow>
  </iv-page-header>
  <!-- Overview KPIs -->
  <section class="space-y-5">
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
      <!-- 4× <iv-stat-card> with <iv-stat-label>, <iv-stat-value>, <iv-stat-trend>, <iv-stat-media>, <iv-stat-footer> -->
    </div>
  </section>
  <!-- Hints trio as KPI cards with temporal icons -->
  <section class="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
    <!-- 3× <iv-stat-card> title="Today|This month|This year" value=… tone=success|primary|warning [loading]=isOverviewLoading -->
  </section>
  <iv-chart-card [options]="chartOptions()" [loading]="isMetricsLoading()" heightClass="h-[24rem]">
    <iv-chart-header>
      <iv-chart-title>…</iv-chart-title>
      <iv-chart-description>Aggregation: … · Last 14 periods</iv-chart-description>
      <iv-chart-actions>
        <!-- report-period filter panel + <iv-button label="View full metrics table"> -->
      </iv-chart-actions>
    </iv-chart-header>
    <iv-chart-empty>No metrics available for this period.</iv-chart-empty>
  </iv-chart-card>
</section>
```

- Outer `space-y-8` (32px) between header/KPI/hints/chart. KPI wrappers `space-y-5`, grids `gap-5 sm:gap-6`.
- Use `<iv-stat-card>` tone semantics (`neutral|primary|success|warning|danger`) and token classes.
- Use `<iv-page-header>` composition (`-breadcrumb`, `-eyebrow`, `-title`, `-description`, `-actions`); no controls projection for reports.

## 6) ChartCard contract

`@invoria/ui` `<iv-chart-card>` (`modules/ui/src/chart-card/`):
inputs `options: EChartsCoreOption | null`, `loading: boolean`, `heightClass = 'h-72'` (override `'h-[24rem]'`). Compose `<iv-chart-header>` (`iv-chart-title`, `iv-chart-description`, `iv-chart-actions`) and `<iv-chart-empty>`; report pages render the shared `<app-report-period-filter-panel>` and action button in `<iv-chart-actions>`. The card renders a skeleton while loading and an empty state when `options` is null/empty.

Rules: compute `EChartsCoreOption` in the page via `computed()`, type it `EChartsCoreOption`
never `any`, use `ECHARTS_PALETTE` + `formatPeriodLabel` from `@invoria/utils`, never `import * as echarts`.

## 7) Routing and sidebar

```ts
// features/orders/orders.routes.ts — reports BEFORE :id
{path:'reports/sales', loadComponent:()=>import('…sales-report-page')},
{path:'reports/sales/metrics', loadComponent:()=>import('…sales-metrics-page')},
{path:'reports/profit', loadComponent:()=>import('…profit-report-page')},
{path:'reports/profit/metrics', loadComponent:()=>import('…profit-metrics-page')},
```
```ts
// layout/dashboard-sidebar.component.ts Sales group
{label:'Sales', icon:TrendingUp, children:[
  {label:'Orders', path:'/orders', icon:ShoppingBag},
  {label:'Sales report', path:'/orders/reports/sales', icon:BarChart3},
  {label:'Sales metrics', path:'/orders/reports/sales/metrics', icon:Table2},
  {label:'Profit report', path:'/orders/reports/profit', icon:Wallet},
  {label:'Profit metrics', path:'/orders/reports/profit/metrics', icon:Table2},
]}
linkActiveOptions(_path:string):IsActiveMatchOptions{
  return {paths:'exact', queryParams:'ignored', matrixParams:'ignored', fragment:'ignored'};
} // prevents subset double-active (Orders vs reports, sales vs sales/metrics)
```

## 8) Sales vs Profit diffs (copy the right one)

|  | Sales | Profit |
|--|-------|--------|
| Entity | `OrderSalesReportPeriod {totalAmount, totalNetAmount, totalReturnAmount}` | `OrderSalesProfitReportPeriod {totalRevenue, totalCost, totalProfit, totalReturnAmount}` |
| Top 4 KPIs | All-time gross/totalAmount, All-time net/totalNetAmount, All-time returns/totalReturnAmount, Today gross/thisDay.totalAmount | All-time profit/totalProfit, revenue/totalRevenue, cost/totalCost, returns/totalReturnAmount |
| Hints value | `thisDay|Month|Year.totalNetAmount` hint `Gross·Returns` | `totalProfit` hint `Revenue·Cost` |
| Chart | Bar 3× `barMaxWidth28 radius[6,6,0,0]` Gross/Net(0.85)/Returns(0.55) `color info/success/danger` boundaryGap true rotate18 | Line smooth area Revenue 0.15 / Cost 0.08 / Profit 0.18 width2.5 `color primary/warning/success` boundaryGap false |
| API | `getOrderSalesReportOverview` + `listOrderSalesReportMetrics` | `getOrderSalesProfitReportOverview` + `listOrderSalesProfitReportMetrics` |

## 9) Metrics pages and filter panels

Metrics table pages use `rxResource` + `toSignal(route.queryParamMap)` for
`period/page/pageSize`, `linkedSignal` for display,
`router.navigate([],{queryParams, queryParamsHandling:'merge'})` on page/filter change.
Filter panel is presentational `input()/output()` with `p-select` for `periodOptions`; list
component is dumb `input(loading, rows, totalRecords) / output(pageChange)`.

## 10) Anti-patterns

- Do not project `p-select`/`Refresh` into `<iv-page-header>` — use `<iv-chart-card>` header/actions.
- Do not `paths:'subset'` for reports (use `exact`).
- Do not cache error/empty (retry must refetch).
- Do not hardcode hex colors — use `ECHARTS_PALETTE`/`ECHARTS_GRID_COMPACT`.
- Do not hardcode `'USD'`/`'EGP'` or build a local `Intl.NumberFormat` — use `formatCurrency`/`formatNumber` (`DEFAULT_CURRENCY_CODE` = EGP).
- Do not use palette hues for KPI/delta text (`text-emerald-600` etc.) — `<iv-stat-card>` tones + `text-success` / `text-warning` / `text-danger`.
- Do not register `provideEchartsCore` outside `app.config.ts`.

## 11) Quick start (e.g. new Completion report)

1. Add `order-completion-report.entity.ts` + `list-order-completion.request.ts`
2. Add `getOrderCompletionReportOverview` + `listOrderCompletionReportMetrics` to `OrdersApiService`
3. Duplicate `order-sales-report-page` → `order-completion-report-page` (keep cache/signals, swap entity/chart type)
4. Add `reports/completion` + `reports/completion/metrics` routes **before** `:id`
5. Add sidebar entries `Completion report` (`BarChart3`) + `Completion metrics` (`Table2`) under Sales
6. Create metrics page + filter/list (reuse sales-metrics scaffold with `ReportPeriod` param)

Deviation breaks caching, exact active, empty diagram, or design parity.
