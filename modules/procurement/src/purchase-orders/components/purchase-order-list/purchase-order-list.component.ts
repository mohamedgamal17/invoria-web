import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { ChevronRight, Inbox, LucideAngularModule } from 'lucide-angular';

import type { PurchaseOrder } from '@invoria/procurement/purchase-orders/models/purchase-order.entity';
import {
  purchaseStateLabel,
  purchaseStateSeverity,
} from '@invoria/procurement/purchase-orders/models/purchase-state.display';
import {
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PAGE_SIZE_OPTIONS,
  type PaginatorPageEvent,
} from '@invoria/utils';
import {
  IV_BUTTON_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_PAGINATOR_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TAG_COMPONENTS,
  IvTooltipDirective,
  type IvPaginatorPageEvent,
  type IvTagTone,
} from '@invoria/ui';

@Component({
  selector: 'app-purchase-order-list',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    IV_PAGINATOR_COMPONENTS,
    IV_SKELETON_COMPONENTS,
    IV_TABLE_COMPONENTS,
    IV_TAG_COMPONENTS,
    IvTooltipDirective,
  ],
  templateUrl: './purchase-order-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseOrderListComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  purchaseOrders = input<PurchaseOrder[]>([]);
  totalRecords = input(0);
  first = input(0);
  pageSize = input(25);
  pageSizeOptions = input(DEFAULT_PAGE_SIZE_OPTIONS);
  loading = input(false);
  /** When false, hides the supplier column (e.g. supplier-scoped embedded lists). */
  showSupplierColumn = input(true);

  pageChange = output<PaginatorPageEvent>();
  view = output<PurchaseOrder>();

  readonly stateLabel = purchaseStateLabel;
  readonly stateSeverity = purchaseStateSeverity;

  protected readonly chevronRightIcon = ChevronRight;
  protected readonly inboxIcon = Inbox;

  readonly skeletonRows = computed(() =>
    Array.from({ length: Math.min(this.pageSize(), 10) }, (_, index) => index),
  );

  supplierDisplay(row: PurchaseOrder): string {
    const name = row.supplier?.name?.trim();
    if (name) {
      return name;
    }
    return row.supplierId;
  }

  protected stateTone(state: PurchaseOrder['state']): IvTagTone {
    switch (this.stateSeverity(state)) {
      case 'success':
        return 'success';
      case 'info':
        return 'info';
      case 'warn':
        return 'warning';
      case 'danger':
        return 'danger';
      default:
        return 'neutral';
    }
  }

  protected onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
      pageCount: event.pageCount,
    });
  }
}
