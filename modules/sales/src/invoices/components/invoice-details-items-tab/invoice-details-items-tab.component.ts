import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExternalLink, Inbox, List, LucideAngularModule } from 'lucide-angular';

import { IV_CARD_COMPONENTS, IV_EMPTY_STATE_COMPONENTS, IV_TABLE_COMPONENTS } from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';
import type { InvoiceItem } from '@invoria/sales/invoices/models/invoice.entity';

@Component({
  selector: 'app-invoice-details-items-tab',
  standalone: true,
  imports: [
    DecimalPipe,
    RouterLink,
    LucideAngularModule,
    IV_CARD_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    IV_TABLE_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './invoice-details-items-tab.component.html',
})
export class InvoiceDetailsItemsTabComponent {
  readonly items = input.required<InvoiceItem[]>();
  readonly currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  protected readonly listIcon = List;
  protected readonly externalLinkIcon = ExternalLink;
  protected readonly inboxIcon = Inbox;

  readonly totalQuantity = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0),
  );

  readonly totalAmount = computed(() =>
    this.items().reduce((sum, item) => sum + item.lineTotal, 0),
  );

  readonly hasItems = computed(() => this.items().length > 0);
}
