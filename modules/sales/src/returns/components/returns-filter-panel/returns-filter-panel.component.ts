import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Filter, LucideAngularModule, X } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_SELECT_COMPONENTS,
  IV_TABLE_FILTER_COMPONENTS,
  type IvSelectOption,
} from '@invoria/ui';
import { buildSelectOptions, numericEnumValues } from '@invoria/utils';
import { ReturnType, returnTypeLabel } from '@invoria/sales/returns/models/return-type.enum';
import type { ReturnsListFilters } from '@invoria/sales/returns/models/returns-list.filters';

@Component({
  selector: 'app-returns-filter-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_LISTBOX_COMPONENTS,
    IV_SELECT_COMPONENTS,
    IV_TABLE_FILTER_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './returns-filter-panel.component.html',
})
export class ReturnsFilterPanelComponent {
  readonly type = input<number | null>(null);
  readonly loading = input(false);

  readonly filtersChange = output<ReturnsListFilters>();
  readonly clearFilters = output<void>();

  protected readonly filterIcon = Filter;
  protected readonly clearIcon = X;

  readonly activeCount = computed(() => (this.type() !== null ? 1 : 0));

  readonly typeOptions: IvSelectOption<number | null>[] = buildSelectOptions(
    numericEnumValues(ReturnType),
    returnTypeLabel,
    { label: 'All types', value: null },
  );

  onTypeChange(value: number | readonly number[] | null | undefined): void {
    const singleValue = Array.isArray(value) ? (value[0] ?? null) : (value as number | null);
    this.filtersChange.emit({ type: singleValue ?? null });
  }

  onClear(): void {
    this.clearFilters.emit();
  }
}
