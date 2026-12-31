import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { LucideAngularModule, Receipt, SlidersHorizontal, Users, X } from 'lucide-angular';

import { createDebouncedInput } from '@invoria/utils';
import {
  IV_BUTTON_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_SELECT_COMPONENTS,
  IV_TABLE_FILTER_COMPONENTS,
  type IvSelectOption,
} from '@invoria/ui';
import type { ReceivablesListFilters } from '@invoria/financial/receivables/models/receivables-list.filters';

@Component({
  selector: 'app-receivables-filter-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_LISTBOX_COMPONENTS,
    IV_SELECT_COMPONENTS,
    IV_TABLE_FILTER_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './receivables-filter-panel.component.html',
})
export class ReceivablesFilterPanelComponent {
  readonly partyId = input<string>('');
  readonly sourceId = input<string>('');
  readonly isPaid = input<boolean | null>(null);
  readonly loading = input<boolean>(false);

  readonly filtersChange = output<ReceivablesListFilters>();
  readonly clearFilters = output<void>();

  protected readonly filterIcon = SlidersHorizontal;
  protected readonly usersIcon = Users;
  protected readonly receiptIcon = Receipt;
  protected readonly clearIcon = X;

  readonly isPaidOptions: readonly IvSelectOption<boolean | null>[] = [
    { label: 'All', value: null },
    { label: 'Paid', value: true },
    { label: 'Unpaid', value: false },
  ];

  private readonly debouncedPartyId = createDebouncedInput(this.partyId, (partyValue: string) =>
    this.emitFilters({ partyId: partyValue }),
  );

  private readonly debouncedSourceId = createDebouncedInput(this.sourceId, (sourceValue: string) =>
    this.emitFilters({ sourceId: sourceValue }),
  );

  readonly localPartyId = this.debouncedPartyId.value;
  readonly localSourceId = this.debouncedSourceId.value;

  protected readonly hasActiveFilters = computed(
    () => Boolean(this.localPartyId()) || Boolean(this.localSourceId()) || this.isPaid() !== null,
  );

  protected readonly activeCount = computed(() => {
    let count = 0;
    if (this.localPartyId()) count += 1;
    if (this.localSourceId()) count += 1;
    if (this.isPaid() !== null) count += 1;
    return count;
  });

  onPartyIdInput(value: string): void {
    this.debouncedPartyId.set(value);
  }

  onSourceIdInput(value: string): void {
    this.debouncedSourceId.set(value);
  }

  onIsPaidChange(value: unknown): void {
    const nextIsPaid = typeof value === 'boolean' ? value : null;
    this.emitFilters({ isPaid: nextIsPaid });
  }

  onClear(): void {
    this.clearFilters.emit();
  }

  private emitFilters(patch: Partial<ReceivablesListFilters>): void {
    this.filtersChange.emit({
      partyId: patch.partyId !== undefined ? patch.partyId : this.localPartyId(),
      sourceId: patch.sourceId !== undefined ? patch.sourceId : this.localSourceId(),
      isPaid: patch.isPaid !== undefined ? patch.isPaid : this.isPaid(),
    });
  }
}
