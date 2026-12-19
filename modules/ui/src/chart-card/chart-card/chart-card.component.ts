import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { EChartsCoreOption } from 'echarts/core';
import { NgxEchartsDirective } from 'ngx-echarts';
import { IvCardComponent } from '../../card';
import { IvBaseComponent } from '../../common';
import { IvSkeletonComponent } from '../../skeleton';

/**
 * Composable ECharts card wrapper (`iv-chart-card`).
 * Compose with `<iv-chart-header>`, `<iv-chart-title>`, `<iv-chart-description>`,
 * `<iv-chart-actions>`, and `<iv-chart-empty>`.
 */
@Component({
  selector: 'iv-chart-card',
  standalone: true,
  imports: [IvCardComponent, IvSkeletonComponent, NgxEchartsDirective],
  templateUrl: './chart-card.component.html',
  styleUrl: './chart-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvChartCardComponent extends IvBaseComponent {
  options = input<EChartsCoreOption | null>(null);
  loading = input<boolean>(false);
  heightClass = input<string>('h-72');
}
