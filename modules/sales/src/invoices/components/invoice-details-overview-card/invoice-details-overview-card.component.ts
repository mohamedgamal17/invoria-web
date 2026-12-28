import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  Check,
  Copy,
  ExternalLink,
  History,
  Info,
  LucideAngularModule,
  Wallet,
} from 'lucide-angular';

import { IV_BUTTON_COMPONENTS, IV_CARD_COMPONENTS, IvTooltipDirective } from '@invoria/ui';
import { createClipboardNotifier, DEFAULT_CURRENCY_CODE } from '@invoria/utils';
import type { Invoice } from '@invoria/sales/invoices/models/invoice.entity';

@Component({
  selector: 'app-invoice-details-overview-card',
  standalone: true,
  imports: [
    DatePipe,
    DecimalPipe,
    RouterLink,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IvTooltipDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './invoice-details-overview-card.component.html',
})
export class InvoiceDetailsOverviewCardComponent {
  readonly invoice = input.required<Invoice>();
  readonly currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  protected readonly infoIcon = Info;
  protected readonly walletIcon = Wallet;
  protected readonly historyIcon = History;
  protected readonly copyIcon = Copy;
  protected readonly checkIcon = Check;
  protected readonly externalLinkIcon = ExternalLink;

  private readonly clipboard = createClipboardNotifier();
  readonly copiedKey = this.clipboard.copiedKey;

  copy(value: string, key: string): void {
    this.clipboard.copy(value, key);
  }
}
