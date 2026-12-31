import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Filter, LucideAngularModule, Search, X } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_SELECT_COMPONENTS,
  IV_TABLE_FILTER_COMPONENTS,
  type IvSelectOption,
} from '@invoria/ui';
import { buildSelectOptions, createDebouncedInput, numericEnumValues } from '@invoria/utils';
import { getOrderStatusLabel } from '@invoria/sales/orders/models/order-actions';
import { OrderStatus } from '@invoria/sales/orders/models/order.entity';
import {
  PaymentStatus,
  PaymentType,
  paymentStatusLabel,
  paymentTypeLabel,
} from '@invoria/sales/orders/models/order-payment.enums';
import type { OrdersListFilters } from '@invoria/sales/orders/models/orders-list.filters';

@Component({
  selector: 'app-orders-filter-panel',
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
  templateUrl: './orders-filter-panel.component.html',
})
export class OrdersFilterPanelComponent {
  readonly orderNumber = input<string>('');
  readonly status = input<number | null>(null);
  readonly paymentStatus = input<number | null>(null);
  readonly paymentType = input<number | null>(null);
  readonly loading = input(false);

  readonly filtersChange = output<OrdersListFilters>();
  readonly clearFilters = output<void>();

  protected readonly filterIcon = Filter;
  protected readonly clearIcon = X;
  protected readonly searchIcon = Search;

  private readonly debouncedOrderNumber = createDebouncedInput(this.orderNumber, (value) =>
    this.emitFilters({ orderNumber: value }),
  );

  readonly localOrderNumber = this.debouncedOrderNumber.value;

  readonly activeCount = computed(() => {
    let count = 0;
    if (this.localOrderNumber().trim()) count += 1;
    if (this.status() !== null) count += 1;
    if (this.paymentStatus() !== null) count += 1;
    if (this.paymentType() !== null) count += 1;
    return count;
  });

  readonly statusOptions: IvSelectOption<number | null>[] = buildSelectOptions(
    numericEnumValues(OrderStatus),
    getOrderStatusLabel,
    { label: 'All statuses', value: null },
  );

  readonly paymentStatusOptions: IvSelectOption<number | null>[] = buildSelectOptions(
    numericEnumValues(PaymentStatus),
    paymentStatusLabel,
    { label: 'All payment statuses', value: null },
  );

  readonly paymentTypeOptions: IvSelectOption<number | null>[] = buildSelectOptions(
    numericEnumValues(PaymentType),
    paymentTypeLabel,
    { label: 'All payment types', value: null },
  );

  onOrderNumberInput(value: string): void {
    this.debouncedOrderNumber.set(value);
  }

  onStatusChange(value: number | readonly number[] | null | undefined): void {
    const singleValue = Array.isArray(value) ? (value[0] ?? null) : (value as number | null);
    this.emitFilters({ status: singleValue ?? null });
  }

  onPaymentStatusChange(value: number | readonly number[] | null | undefined): void {
    const singleValue = Array.isArray(value) ? (value[0] ?? null) : (value as number | null);
    this.emitFilters({ paymentStatus: singleValue ?? null });
  }

  onPaymentTypeChange(value: number | readonly number[] | null | undefined): void {
    const singleValue = Array.isArray(value) ? (value[0] ?? null) : (value as number | null);
    this.emitFilters({ paymentType: singleValue ?? null });
  }

  onClear(): void {
    this.clearFilters.emit();
  }

  private emitFilters(patch: Partial<OrdersListFilters>): void {
    this.filtersChange.emit({
      orderNumber: patch.orderNumber ?? this.localOrderNumber(),
      status: patch.status !== undefined ? patch.status : this.status(),
      paymentStatus: patch.paymentStatus !== undefined ? patch.paymentStatus : this.paymentStatus(),
      paymentType: patch.paymentType !== undefined ? patch.paymentType : this.paymentType(),
    });
  }
}
