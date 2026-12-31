import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Filter, LucideAngularModule, Search, X } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_SELECT_COMPONENTS,
  IV_TABLE_FILTER_COMPONENTS,
} from '@invoria/ui';
import {
  buildSelectOptions,
  createDebouncedInput,
  numericEnumValues,
  type SelectOption,
} from '@invoria/utils';
import { PurchaseState } from '@invoria/procurement/purchase-orders/enums/purchase-state.enum';
import type { PurchaseOrdersListFilters } from '@invoria/procurement/purchase-orders/models/purchase-orders-list.filters';
import { purchaseStateLabel } from '@invoria/procurement/purchase-orders/models/purchase-state.display';

@Component({
  selector: 'app-purchase-orders-filter-panel',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_LISTBOX_COMPONENTS,
    IV_SELECT_COMPONENTS,
    IV_TABLE_FILTER_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './purchase-orders-filter-panel.component.html',
})
export class PurchaseOrdersFilterPanelComponent {
  purchaseNumber = input<string>('');
  status = input<number | null>(null);
  loading = input(false);

  filtersChange = output<PurchaseOrdersListFilters>();
  clearFilters = output<void>();

  protected readonly filterIcon = Filter;
  protected readonly clearIcon = X;
  protected readonly searchIcon = Search;

  private readonly debouncedPurchaseNumber = createDebouncedInput(this.purchaseNumber, (value) =>
    this.emitFilters({ purchaseNumber: value }),
  );

  readonly localPurchaseNumber = this.debouncedPurchaseNumber.value;

  readonly activeCount = computed(() => {
    let count = 0;
    if (this.localPurchaseNumber().trim()) count += 1;
    if (this.status() !== null) count += 1;
    return count;
  });

  readonly statusOptions: SelectOption<number | null>[] = buildSelectOptions(
    numericEnumValues(PurchaseState),
    purchaseStateLabel,
    { label: 'All statuses', value: null },
  );

  onPurchaseNumberInput(value: string): void {
    this.debouncedPurchaseNumber.set(value);
  }

  onStatusChange(value: number | readonly number[] | null | undefined): void {
    const normalized = Array.isArray(value) ? (value[0] ?? null) : (value ?? null);
    this.emitFilters({ status: normalized });
  }

  onClear(): void {
    this.clearFilters.emit();
  }

  private emitFilters(patch: Partial<PurchaseOrdersListFilters>): void {
    this.filtersChange.emit({
      purchaseNumber: patch.purchaseNumber ?? this.localPurchaseNumber(),
      status: patch.status !== undefined ? patch.status : this.status(),
    });
  }
}
