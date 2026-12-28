import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { IV_PROGRESS_BAR_COMPONENTS, IV_TAG_COMPONENTS, type IvTagTone } from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';
import {
  PaymentStatus,
  PaymentType,
  paymentStatusLabel,
  paymentTypeLabel,
} from '@invoria/sales/orders/models/order-payment.enums';
import type { UiOrder } from '@invoria/sales/orders/models/order-ui.model';

@Component({
  selector: 'app-order-summary-payment',
  standalone: true,
  imports: [DecimalPipe, IV_PROGRESS_BAR_COMPONENTS, IV_TAG_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-summary-payment.component.html',
})
export class OrderSummaryPaymentComponent {
  readonly order = input.required<UiOrder>();
  readonly currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  paymentTypeDisplay(type: PaymentType | undefined): string {
    return type !== undefined ? paymentTypeLabel(type) : '—';
  }

  paymentStatusDisplay(status: PaymentStatus | undefined): string {
    return status !== undefined ? paymentStatusLabel(status) : '—';
  }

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
