import { DatePipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  History,
  Info,
  LucideAngularModule,
  Wallet,
} from 'lucide-angular';
import {
  DEFAULT_CURRENCY_CODE,
  type FinancialObligation,
  type FinancialObligationStatus,
  financialObligationStatusLabel,
  createClipboardNotifier,
} from '@invoria/utils';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_TAG_COMPONENTS,
} from '@invoria/ui';
import { financialObligationStatusTone } from '../financial-obligation-status';

@Component({
  selector: 'app-financial-obligation-overview-card',
  standalone: true,
  imports: [
    DatePipe,
    DecimalPipe,
    RouterLink,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_TAG_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './financial-obligation-overview-card.component.html',
})
export class FinancialObligationOverviewCardComponent {
  obligation = input.required<FinancialObligation>();
  entityLabel = input.required<string>();
  partyLabel = input.required<string>();
  sourceLabel = input.required<string>();
  partyRoute = input.required<string>();
  sourceRoute = input.required<string>();
  sourceDisplayKey = input.required<'purchaseNumber' | 'orderNumber'>();
  currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  settleRequest = output<void>();

  protected readonly infoIcon = Info;
  protected readonly walletIcon = Wallet;
  protected readonly historyIcon = History;
  protected readonly copyIcon = Copy;
  protected readonly copiedIcon = Check;
  protected readonly externalLinkIcon = ExternalLink;
  protected readonly checkCircleIcon = CheckCircle2;

  private readonly clipboard = createClipboardNotifier();
  readonly copiedKey = this.clipboard.copiedKey;

  copy(value: string, key: string): void {
    this.clipboard.copy(value, key);
  }

  sourceDisplay(obligation: FinancialObligation): string {
    const source = obligation.source;
    return (
      (this.sourceDisplayKey() === 'purchaseNumber'
        ? source?.purchaseNumber
        : source?.orderNumber) ?? obligation.sourceId
    );
  }

  statusLabel(status: FinancialObligationStatus): string {
    return financialObligationStatusLabel(status);
  }

  statusTone(status: FinancialObligationStatus): ReturnType<typeof financialObligationStatusTone> {
    return financialObligationStatusTone(status);
  }
}
