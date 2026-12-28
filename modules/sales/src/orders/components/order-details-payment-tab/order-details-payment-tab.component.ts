import { DatePipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import {
  IV_CARD_COMPONENTS,
  IV_PROGRESS_BAR_COMPONENTS,
  IV_STAT_CARD_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TAG_COMPONENTS,
  type IvTagTone,
} from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';
import {
  PaymentStatus,
  PaymentType,
  paymentMethodLabel,
  paymentStatusLabel,
  paymentTypeLabel,
} from '@invoria/sales/orders/models/order-payment.enums';
import type { UiOrder } from '@invoria/sales/orders/models/order-ui.model';

@Component({
  selector: 'app-order-details-payment-tab',
  standalone: true,
  imports: [
    DatePipe,
    DecimalPipe,
    IV_CARD_COMPONENTS,
    IV_PROGRESS_BAR_COMPONENTS,
    IV_STAT_CARD_COMPONENTS,
    IV_TABLE_COMPONENTS,
    IV_TAG_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-details-payment-tab.component.html',
})
export class OrderDetailsPaymentTabComponent {
  readonly order = input.required<UiOrder>();
  readonly currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  readonly paymentMethodLabel = paymentMethodLabel;

  readonly paidPercent = computed(() => {
    const order = this.order();
    if (
      order.amountPaid == null ||
      !Number.isFinite(order.netOfTotalOrderAmount) ||
      order.netOfTotalOrderAmount <= 0
    ) {
      return null;
    }
    return Math.min((order.amountPaid / order.netOfTotalOrderAmount) * 100, 100);
  });

  readonly paymentFiguresAligned = computed(() => {
    const order = this.order();
    if (order.amountPaid == null || order.amountOutstanding == null) {
      return true;
    }
    return (
      Math.abs(order.amountPaid + order.amountOutstanding - order.netOfTotalOrderAmount) <= 0.02
    );
  });

  paymentTypeDisplay(type: PaymentType | undefined): string {
    return type !== undefined ? paymentTypeLabel(type) : '—';
  }

  paymentStatusDisplay(status: PaymentStatus | undefined): string {
    return status !== undefined ? paymentStatusLabel(status) : '—';
  }

  getPaymentStatusTone(status: PaymentStatus | undefined): IvTagTone {
    switch (status) {
      case PaymentStatus.Paid:
        return 'success';
      case PaymentStatus.Partial:
        return 'warning';
      case PaymentStatus.Unpaid:
      default:
        return 'neutral';
    }
  }

  getPaymentTypeTone(type: PaymentType | undefined): IvTagTone {
    switch (type) {
      case PaymentType.Immediate:
        return 'info';
      case PaymentType.Debt:
        return 'warning';
      default:
        return 'neutral';
    }
  }
}
