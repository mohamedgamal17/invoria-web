import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LucideAngularModule, SlidersHorizontal, X } from 'lucide-angular';
import {
  REPORT_SERIES_PERIOD_OPTIONS,
  ReportPeriod,
  type ReportPeriodFilters,
} from '@invoria/utils';
import { IvButtonComponent } from '../../button';
import { IvLabelComponent, IvSelectComponent, type IvSelectOption } from '../../forms';
import { SurfaceCardComponent } from '../surface-card/surface-card.component';

/**
 * Period filter shared by every metrics/report page.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release. Prefer `<iv-card>`, `<iv-label>`, and `<iv-select>` directly.
 */
@Component({
  selector: 'app-report-period-filter-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    IvButtonComponent,
    IvLabelComponent,
    IvSelectComponent,
    SurfaceCardComponent,
  ],
  templateUrl: './report-period-filter-panel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportPeriodFilterPanelComponent {
  period = input<ReportPeriod>(ReportPeriod.Daily);
  loading = input(false);
  inputId = input('report-period-filter');

  filtersChange = output<ReportPeriodFilters>();
  clearFilters = output<void>();

  protected readonly filterIcon = SlidersHorizontal;
  protected readonly clearIcon = X;

  readonly periodOptions: readonly IvSelectOption<ReportPeriod>[] =
    REPORT_SERIES_PERIOD_OPTIONS.map((option) => ({
      label: option.label,
      value: option.value,
    }));

  onPeriodChange(value: ReportPeriod | readonly ReportPeriod[] | null | undefined): void {
    if (value === null || value === undefined || Array.isArray(value)) {
      return;
    }
    this.filtersChange.emit({ period: value as ReportPeriod });
  }

  onClear(): void {
    this.clearFilters.emit();
  }
}
