import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LucideAngularModule, SlidersHorizontal, X } from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_FILTER_PANEL_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_SELECT_COMPONENTS,
  type IvSelectOption,
} from '@invoria/ui';
import {
  REPORT_SERIES_PERIOD_OPTIONS,
  ReportPeriod,
  type ReportPeriodFilters,
} from '@invoria/utils';

/**
 * Period filter shared by every metrics/report page.
 */
@Component({
  selector: 'app-report-period-filter-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_FILTER_PANEL_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_LISTBOX_COMPONENTS,
    IV_SELECT_COMPONENTS,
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
