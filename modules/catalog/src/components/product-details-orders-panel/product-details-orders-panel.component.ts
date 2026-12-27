import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ArrowRight, LucideAngularModule, RefreshCw, ShoppingBag } from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_STAT_CARD_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TAG_COMPONENTS,
  type IvTagTone,
} from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE, formatCurrency } from '@invoria/utils';
import { getOrderStatusSeverity } from '@invoria/sales';
import type { OrderStatus } from '@invoria/sales';
import type {
  ProductOrderRowSummary,
  ProductOrdersAggregateSummary,
} from '@invoria/catalog/models/product-order-summary';

@Component({
  selector: 'app-product-details-orders-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    ...IV_TABLE_COMPONENTS,
    ...IV_STAT_CARD_COMPONENTS,
    ...IV_TAG_COMPONENTS,
    ...IV_SKELETON_COMPONENTS,
    ...IV_EMPTY_STATE_COMPONENTS,
    ...IV_BUTTON_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-details-orders-panel.component.html',
})
export class ProductDetailsOrdersPanelComponent {
  protected readonly refreshIcon = RefreshCw;
  protected readonly arrowRightIcon = ArrowRight;
  protected readonly emptyIcon = ShoppingBag;
  protected readonly skeletonStatIndices = [0, 1, 2, 3, 4, 5];

  readonly rows = input.required<ProductOrderRowSummary[]>();
  readonly aggregate = input.required<ProductOrdersAggregateSummary>();
  readonly loading = input(false);
  readonly currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  readonly viewOrder = output<ProductOrderRowSummary>();
  readonly reload = output<void>();

  readonly hasRows = computed(() => this.rows().length > 0);

  statusTone(status: OrderStatus): IvTagTone {
    const severity = getOrderStatusSeverity(status);
    if (severity === 'warn') {
      return 'warning';
    }
    if (severity === 'success' || severity === 'info' || severity === 'danger') {
      return severity;
    }
    return 'neutral';
  }

  formatAmount(amount: number): string {
    return formatCurrency(amount, this.currencyCode());
  }
}
