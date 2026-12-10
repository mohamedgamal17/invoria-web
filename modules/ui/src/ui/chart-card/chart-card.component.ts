import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { NgxEchartsDirective } from 'ngx-echarts';
import type { EChartsCoreOption } from 'echarts/core';
import {
  REPORT_SERIES_PERIOD_OPTIONS,
  ReportPeriod,
  type ReportPeriodOption,
  echartsAxisColor,
  echartsGridColor,
  echartsLabelColor,
  generatePlaceholderCategoryLabels,
  resolvePlaceholderYInterval,
  resolvePlaceholderYMax,
  type PlaceholderYKind,
} from '@invoria/utils';
import { ThemeService } from '@invoria/core';
import { IvButtonComponent } from '../../button';
import { IvCardComponent } from '../../card';

/**
 * Canonical ECharts wrapper for the app built on `<iv-card>` and `<iv-button>`.
 * Smart pages compute `EChartsCoreOption` via `computed()` and pass via `[options]`.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release.
 */
@Component({
  selector: 'app-chart-card',
  standalone: true,
  imports: [IvCardComponent, IvButtonComponent, NgxEchartsDirective],
  styleUrl: '../_shared/composite-patterns.scss',
  templateUrl: './chart-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
})
export class ChartCardComponent {
  private readonly themeService = inject(ThemeService);

  title = input.required<string>();
  subtitle = input<string>('');
  options = input<EChartsCoreOption | null>(null);
  loading = input(false);
  heightClass = input('h-72');

  showPeriodSelector = input(false);
  selectedPeriod = input<ReportPeriod | null>(null);
  periodOptions = input<ReportPeriodOption[]>(REPORT_SERIES_PERIOD_OPTIONS);
  periodChange = output<ReportPeriod>();

  readonly emptyText = input<string>('');
  readonly placeholderCount = input<number>(14);
  readonly placeholderYMax = input<number | null>(null);
  readonly placeholderYKind = input<PlaceholderYKind | null>(null);
  readonly placeholderXLabels = input<string[] | null>(null);

  readonly emptyOptions = computed<EChartsCoreOption>(() => {
    this.themeService.isDark();
    const axisColor = echartsAxisColor();
    const labelColor = echartsLabelColor();
    const gridColor = echartsGridColor();
    const count = this.placeholderCount();
    const xData =
      this.placeholderXLabels() ??
      (this.selectedPeriod() != null
        ? generatePlaceholderCategoryLabels(this.selectedPeriod(), count)
        : generatePlaceholderCategoryLabels(null, count));

    const yMax = resolvePlaceholderYMax(this.placeholderYKind(), this.placeholderYMax());
    const yInterval = resolvePlaceholderYInterval(yMax);
    const isDaily = this.selectedPeriod() === ReportPeriod.Daily;

    return {
      tooltip: { trigger: 'axis', show: false },
      legend: { show: false, data: [], bottom: 0 },
      grid: {
        left: 16,
        right: 16,
        top: 16,
        bottom: 36,
        containLabel: true,
        borderColor: 'transparent',
      },
      xAxis: {
        type: 'category',
        data: xData,
        boundaryGap: true,
        axisLine: { lineStyle: { color: axisColor } },
        axisTick: { show: false },
        axisLabel: {
          fontSize: 10,
          color: labelColor,
          interval: 0,
          rotate: isDaily ? 0 : 18,
          lineHeight: isDaily ? 12 : undefined,
        } as unknown as Record<string, unknown>,
        splitLine: { show: false },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: yMax,
        interval: yInterval,
        axisLine: { show: false },
        axisLabel: { fontSize: 10, color: labelColor },
        splitLine: { show: true, lineStyle: { type: 'dashed', color: gridColor } },
      },
      series: [],
      ...(this.emptyText()
        ? ({
            graphic: {
              type: 'text',
              left: 'center',
              top: 'middle',
              style: {
                text: this.emptyText(),
                fill: labelColor,
                fontSize: 12,
                fontWeight: 500,
              },
            },
          } as unknown as EChartsCoreOption)
        : {}),
    };
  });

  onPeriodChange(value: ReportPeriod): void {
    this.periodChange.emit(value);
  }
}
