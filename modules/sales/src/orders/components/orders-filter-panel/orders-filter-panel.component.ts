import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Filter, LucideAngularModule, Search, X } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_SELECT_BUTTON_COMPONENTS,
  IV_TABLE_FILTER_COMPONENTS,
  type IvSelectOption,
  type IvTableFilterVariant,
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
    IV_SELECT_BUTTON_COMPONENTS,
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
  readonly variant = input<IvTableFilterVariant>('surface');
  readonly collapsible = input(true);
  readonly idPrefix = input('orders-filter');

  readonly filtersChange = output<OrdersListFilters>();
  readonly clearFilters = output<void>();

  protected readonly filterIcon = Filter;
  protected readonly clearIcon = X;
  protected readonly searchIcon = Search;

  protected readonly orderNumberInputId = computed(() => `${this.idPrefix()}-order-number`);
  protected readonly orderGroupHeadingId = computed(() => `${this.idPrefix()}-order-group-heading`);
  protected readonly paymentGroupHeadingId = computed(
    () => `${this.idPrefix()}-payment-group-heading`,
  );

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
    numericEnumValues(OrderStatus).filter(
      (orderStatus) => orderStatus !== OrderStatus.RevisionPending,
    ),
    (orderStatus) => formatOrderStatusFilterLabel(getOrderStatusLabel(orderStatus)),
    { label: 'All', value: null },
  );

  readonly paymentStatusOptions: IvSelectOption<number | null>[] = buildSelectOptions(
    numericEnumValues(PaymentStatus),
    paymentStatusLabel,
    { label: 'All', value: null },
  );

  readonly paymentTypeOptions: IvSelectOption<number | null>[] = buildSelectOptions(
    numericEnumValues(PaymentType),
    paymentTypeLabel,
    { label: 'All', value: null },
  );

  onOrderNumberInput(value: string): void {
    this.debouncedOrderNumber.set(value);
  }

  onStatusChange(value: number | readonly number[] | null | undefined): void {
    this.emitFilters({ status: this.extractSingleValue(value) });
  }

  onPaymentStatusChange(value: number | readonly number[] | null | undefined): void {
    this.emitFilters({ paymentStatus: this.extractSingleValue(value) });
  }

  onPaymentTypeChange(value: number | readonly number[] | null | undefined): void {
    this.emitFilters({ paymentType: this.extractSingleValue(value) });
  }

  onClear(): void {
    this.clearFilters.emit();
  }

  private extractSingleValue(value: number | readonly number[] | null | undefined): number | null {
    const singleValue = Array.isArray(value) ? (value[0] ?? null) : (value as number | null);
    return singleValue ?? null;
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

function formatOrderStatusFilterLabel(rawLabel: string): string {
  const words = rawLabel.toLowerCase().replace(/_/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}
