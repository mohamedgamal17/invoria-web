import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { LucideAngularModule, Receipt, SlidersHorizontal, X } from 'lucide-angular';

import { createDebouncedInput } from '@invoria/utils';
import {
  IV_AUTOCOMPLETE_COMPONENTS,
  IV_BUTTON_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_SELECT_COMPONENTS,
  IV_TABLE_FILTER_COMPONENTS,
  type IvAutocompleteSearchEvent,
  type IvSelectOption,
} from '@invoria/ui';
import type {
  PayablesListFilters,
  SupplierRef,
} from '@invoria/financial/payables/models/payables-list.filters';

@Component({
  selector: 'app-payables-filter-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    IV_AUTOCOMPLETE_COMPONENTS,
    IV_BUTTON_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_LISTBOX_COMPONENTS,
    IV_SELECT_COMPONENTS,
    IV_TABLE_FILTER_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './payables-filter-panel.component.html',
})
export class PayablesFilterPanelComponent {
  /** Supplier options (id -> name) loaded once by the smart page. */
  readonly suppliers = input<SupplierRef[]>([]);
  readonly supplierId = input<string>('');
  readonly sourceId = input<string>('');
  readonly isPaid = input<boolean | null>(null);
  readonly loading = input<boolean>(false);

  readonly filtersChange = output<PayablesListFilters>();
  readonly clearFilters = output<void>();

  protected readonly filterIcon = SlidersHorizontal;
  protected readonly receiptIcon = Receipt;
  protected readonly clearIcon = X;

  readonly localSupplierId = signal<string>('');
  readonly supplierSearchQuery = signal<string>('');

  readonly isPaidOptions: readonly IvSelectOption<boolean | null>[] = [
    { label: 'All', value: null },
    { label: 'Paid', value: true },
    { label: 'Unpaid', value: false },
  ];

  readonly filteredSuppliers = computed<readonly SupplierRef[]>(() => {
    const query = this.supplierSearchQuery().trim().toLowerCase();
    const list = this.suppliers();
    if (!query) {
      return list;
    }
    return list.filter((supplier) => supplier.name.toLowerCase().includes(query));
  });

  readonly selectedSupplierLabel = computed<string>(() => {
    const currentId = this.localSupplierId();
    if (!currentId) {
      return '';
    }
    return this.suppliers().find((supplier) => supplier.id === currentId)?.name ?? currentId;
  });

  protected readonly hasActiveFilters = computed(
    () =>
      Boolean(this.localSupplierId()) || Boolean(this.localSourceId()) || this.isPaid() !== null,
  );

  protected readonly activeCount = computed(() => {
    let count = 0;
    if (this.localSupplierId()) count += 1;
    if (this.localSourceId()) count += 1;
    if (this.isPaid() !== null) count += 1;
    return count;
  });

  private readonly debouncedSourceId = createDebouncedInput(this.sourceId, (sourceValue: string) =>
    this.emitFilters({ sourceId: sourceValue }),
  );

  readonly localSourceId = this.debouncedSourceId.value;

  constructor() {
    effect(() => {
      this.localSupplierId.set(this.supplierId());
    });
  }

  onSupplierSearch(event: IvAutocompleteSearchEvent): void {
    this.supplierSearchQuery.set(event.query);
  }

  onSupplierIdChange(value: unknown): void {
    const nextSupplierId = typeof value === 'string' ? value : '';
    this.localSupplierId.set(nextSupplierId);
    if (!nextSupplierId) {
      this.supplierSearchQuery.set('');
    }
    this.emitFilters({ supplierId: nextSupplierId });
  }

  onSourceIdInput(value: string): void {
    this.debouncedSourceId.set(value);
  }

  onIsPaidChange(value: unknown): void {
    const nextIsPaid = typeof value === 'boolean' ? value : null;
    this.emitFilters({ isPaid: nextIsPaid });
  }

  onClear(): void {
    this.supplierSearchQuery.set('');
    this.clearFilters.emit();
  }

  private emitFilters(patch: Partial<PayablesListFilters>): void {
    this.filtersChange.emit({
      supplierId: patch.supplierId !== undefined ? patch.supplierId : this.localSupplierId(),
      sourceId: patch.sourceId !== undefined ? patch.sourceId : this.localSourceId(),
      isPaid: patch.isPaid !== undefined ? patch.isPaid : this.isPaid(),
    });
  }
}
