import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Inbox, LucideAngularModule } from 'lucide-angular';
import { IV_EMPTY_STATE_COMPONENTS, IV_TABLE_COMPONENTS } from '@invoria/ui';

import type { PurchaseOrder, PurchaseOrderItem } from '@invoria/procurement/purchase-orders/models/purchase-order.entity';

@Component({
  selector: 'app-purchase-order-details-lines-tab',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, IV_EMPTY_STATE_COMPONENTS, IV_TABLE_COMPONENTS],
  templateUrl: './purchase-order-details-lines-tab.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseOrderDetailsLinesTabComponent {
  purchaseOrder = input.required<PurchaseOrder>();
  currencyCode = input.required<string>();
  lineLabel = input.required<(line: PurchaseOrderItem) => string>();

  protected readonly inboxIcon = Inbox;
}
