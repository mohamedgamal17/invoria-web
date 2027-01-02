import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DatePipe, DecimalPipe, NgClass } from '@angular/common';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  Eye,
  LucideAngularModule,
  Minus,
  MoreVertical,
  Pencil,
  ShoppingBag,
  Trash2,
  Wallet,
  XCircle,
  Zap,
  type LucideIconData,
} from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_ITEM_COMPONENTS,
  IV_MENU_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TAG_COMPONENTS,
  IvMenuComponent,
  IvPaginatorComponent,
  IvSkeletonComponent,
  IvTooltipDirective,
  type IvPaginatorPageEvent,
  type IvTagTone,
} from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE, type PaginatorPageEvent } from '@invoria/utils';
import type { UiOrder } from '@invoria/sales/orders/models/order-ui.model';
import { OrderStatus } from '@invoria/sales/orders/models/order.entity';
import {
  canEditOrder,
  getOrderStatusLabel,
  getOrderStatusUserLabel,
} from '@invoria/sales/orders/models/order-actions';
import { OrdersFilterPanelComponent } from '../orders-filter-panel/orders-filter-panel.component';
import type { OrdersListFilters } from '@invoria/sales/orders/models/orders-list.filters';
import {
  PaymentStatus,
  PaymentType,
  paymentStatusLabel,
  paymentTypeLabel,
} from '@invoria/sales/orders/models/order-payment.enums';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [
    DatePipe,
    DecimalPipe,
    NgClass,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    ...IV_ITEM_COMPONENTS,
    ...IV_MENU_COMPONENTS,
    IV_TABLE_COMPONENTS,
    IV_TAG_COMPONENTS,
    IvPaginatorComponent,
    IvSkeletonComponent,
    IvTooltipDirective,
    OrdersFilterPanelComponent,
  ],
  templateUrl: './order-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderListComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  readonly OrderStatus = OrderStatus;

  readonly orders = input<UiOrder[]>([]);
  readonly totalRecords = input(0);
  readonly first = input(0);
  readonly pageSize = input(10);
  readonly pageSizeOptions = input([5, 10, 20]);
  readonly loading = input(false);
  readonly showDelete = input(false);
  readonly showFilters = input(true);
  readonly orderNumber = input<string>('');
  readonly status = input<number | null>(null);
  readonly paymentStatus = input<number | null>(null);
  readonly paymentType = input<number | null>(null);

  readonly pageChange = output<PaginatorPageEvent>();
  readonly view = output<UiOrder>();
  readonly edit = output<UiOrder>();
  readonly delete = output<UiOrder>();
  readonly filtersChange = output<OrdersListFilters>();
  readonly clearFilters = output<void>();

  protected readonly arrowRightIcon = ArrowRight;
  protected readonly viewIcon = Eye;
  protected readonly editIcon = Pencil;
  protected readonly moreActionsIcon = MoreVertical;
  protected readonly trashIcon = Trash2;
  protected readonly emptyIcon = ShoppingBag;
  protected readonly orderIcon = ShoppingBag;

  private readonly actionsMenu = viewChild<IvMenuComponent>('actionsMenu');
  readonly activeMenuOrder = signal<UiOrder | null>(null);
  readonly isActionsMenuOpen = signal(false);

  readonly skeletonRows = computed(() => {
    const count = Math.min(Math.max(this.pageSize(), 3), 8);
    return Array.from({ length: count }, (_, rowIndex) => rowIndex);
  });

  protected onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
    });
  }

  canEditOrder(order: UiOrder): boolean {
    return canEditOrder(order);
  }

  canDeleteOrder(order: UiOrder): boolean {
    return this.showDelete() && order.status === OrderStatus.Pending;
  }

  isOrderMenuOpen(order: UiOrder): boolean {
    return this.isActionsMenuOpen() && this.activeMenuOrder()?.id === order.id;
  }

  onActionsTriggerClick(event: Event, order: UiOrder): void {
    event.stopPropagation();
    const triggerElement = event.currentTarget as HTMLElement;

    if (this.isActionsMenuOpen() && this.activeMenuOrder()?.id === order.id) {
      this.actionsMenu()?.hide();
      return;
    }

    this.activeMenuOrder.set(order);
    this.actionsMenu()?.show(triggerElement);
  }

  onActionsMenuClosed(): void {
    this.activeMenuOrder.set(null);
  }

  onMenuViewDetails(): void {
    const order = this.activeMenuOrder();
    if (!order) {
      return;
    }
    this.view.emit(order);
  }

  onMenuEditOrder(): void {
    const order = this.activeMenuOrder();
    if (!order || !this.canEditOrder(order)) {
      return;
    }
    this.edit.emit(order);
  }

  onMenuDeleteOrder(): void {
    const order = this.activeMenuOrder();
    if (!order || !this.canDeleteOrder(order)) {
      return;
    }
    this.delete.emit(order);
  }

  getOrderStatusSeverity(
    status: OrderStatus,
  ): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' | undefined {
    switch (status) {
      case OrderStatus.Completed:
        return 'success';
      case OrderStatus.Processing:
        return 'info';
      case OrderStatus.Revision:
      case OrderStatus.RevisionPending:
        return 'warn';
      case OrderStatus.Pending:
        return 'secondary';
      case OrderStatus.Cancelled:
        return 'danger';
      default:
        return 'secondary';
    }
  }

  orderStatusTone(status: OrderStatus): IvTagTone {
    const severity = this.getOrderStatusSeverity(status);
    if (severity === 'warn') {
      return 'warning';
    }
    if (severity === 'success' || severity === 'info' || severity === 'danger') {
      return severity;
    }
    return 'neutral';
  }

  statusLabel(status: OrderStatus): string {
    return getOrderStatusLabel(status);
  }

  statusUserLabel(status: OrderStatus): string {
    return getOrderStatusUserLabel(status);
  }

  customerDisplayName(order: UiOrder): string {
    const name = order.customerName?.trim();
    return name ? name : 'No customer on file';
  }

  paymentTypeDisplay(type: PaymentType | undefined): string {
    return type !== undefined ? paymentTypeLabel(type) : '—';
  }

  paymentStatusDisplay(status: PaymentStatus | undefined): string {
    return status !== undefined ? paymentStatusLabel(status) : '—';
  }

  getPaymentStatusIconData(status: PaymentStatus | undefined): LucideIconData {
    if (status === undefined) return Minus;
    switch (status) {
      case PaymentStatus.Paid:
        return CheckCircle2;
      case PaymentStatus.Partial:
        return Clock;
      case PaymentStatus.Unpaid:
      default:
        return XCircle;
    }
  }

  getPaymentStatusTextClass(status: PaymentStatus | undefined): string {
    if (status === undefined) return 'text-muted-foreground';
    switch (status) {
      case PaymentStatus.Paid:
        return 'text-success';
      case PaymentStatus.Partial:
        return 'text-warning';
      case PaymentStatus.Unpaid:
        return 'text-danger';
      default:
        return 'text-muted-foreground';
    }
  }

  getPaymentTypeIconData(type: PaymentType | undefined): LucideIconData {
    if (type === undefined) return Minus;
    switch (type) {
      case PaymentType.Immediate:
        return Zap;
      case PaymentType.Debt:
        return CreditCard;
      default:
        return Wallet;
    }
  }

  getPaymentTypeTextClass(type: PaymentType | undefined): string {
    if (type === undefined) return 'text-muted-foreground';
    switch (type) {
      case PaymentType.Immediate:
        return 'text-primary';
      case PaymentType.Debt:
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  }
}
