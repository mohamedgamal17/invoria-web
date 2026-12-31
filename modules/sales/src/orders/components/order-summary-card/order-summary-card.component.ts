import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExternalLink, LucideAngularModule } from 'lucide-angular';

import { IV_CARD_COMPONENTS, IV_TAG_COMPONENTS, type IvTagTone } from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';
import {
  getOrderStatusSeverity,
  getOrderStatusUserLabel,
} from '@invoria/sales/orders/models/order-actions';
import type { UiOrder } from '@invoria/sales/orders/models/order-ui.model';
import { OrderSummaryPricesComponent } from './order-summary-prices.component';
import { OrderSummaryPaymentComponent } from './order-summary-payment.component';

@Component({
  selector: 'app-order-summary-card',
  standalone: true,
  imports: [
    DatePipe,
    RouterLink,
    LucideAngularModule,
    IV_CARD_COMPONENTS,
    IV_TAG_COMPONENTS,
    OrderSummaryPricesComponent,
    OrderSummaryPaymentComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-summary-card.component.html',
})
export class OrderSummaryCardComponent {
  readonly order = input.required<UiOrder>();
  readonly currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  protected readonly externalLinkIcon = ExternalLink;

  readonly statusUserLabel = computed(() => getOrderStatusUserLabel(this.order().status));

  readonly statusTone = computed<IvTagTone>(() => {
    const severity = getOrderStatusSeverity(this.order().status);
    if (severity === 'warn') {
      return 'warning';
    }
    if (severity === 'success' || severity === 'info' || severity === 'danger') {
      return severity;
    }
    return 'neutral';
  });

  readonly allocationLabel = computed(() =>
    this.order().orderAllocated ? 'Allocated' : 'Pending allocation',
  );

  readonly allocationTone = computed<IvTagTone>(() =>
    this.order().orderAllocated ? 'success' : 'warning',
  );
}
