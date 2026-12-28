import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Filter, LucideAngularModule, Receipt, Users, X } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_FILTER_PANEL_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
} from '@invoria/ui';
import { createDebouncedInput } from '@invoria/utils';
import type { InvoicesListFilters } from '@invoria/sales/invoices/models/invoices-list.filters';

@Component({
  selector: 'app-invoices-filter-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_FILTER_PANEL_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IV_LABEL_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './invoices-filter-panel.component.html',
})
export class InvoicesFilterPanelComponent {
  readonly customerId = input<string>('');
  readonly orderId = input<string>('');
  readonly loading = input(false);

  readonly filtersChange = output<InvoicesListFilters>();
  readonly clearFilters = output<void>();

  protected readonly filterIcon = Filter;
  protected readonly clearIcon = X;
  protected readonly usersIcon = Users;
  protected readonly receiptIcon = Receipt;

  private readonly debouncedCustomerId = createDebouncedInput(this.customerId, (value) =>
    this.emitFilters({ customerId: value }),
  );

  private readonly debouncedOrderId = createDebouncedInput(this.orderId, (value) =>
    this.emitFilters({ orderId: value }),
  );

  readonly localCustomerId = this.debouncedCustomerId.value;
  readonly localOrderId = this.debouncedOrderId.value;

  onCustomerIdInput(value: string): void {
    this.debouncedCustomerId.set(value);
  }

  onOrderIdInput(value: string): void {
    this.debouncedOrderId.set(value);
  }

  onClear(): void {
    this.clearFilters.emit();
  }

  private emitFilters(patch: Partial<InvoicesListFilters>): void {
    this.filtersChange.emit({
      customerId: patch.customerId !== undefined ? patch.customerId : this.localCustomerId(),
      orderId: patch.orderId !== undefined ? patch.orderId : this.localOrderId(),
    });
  }
}
