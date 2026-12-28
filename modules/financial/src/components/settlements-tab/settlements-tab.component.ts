import { DatePipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CheckCircle2, Inbox, ListChecks, LucideAngularModule } from 'lucide-angular';
import { DEFAULT_CURRENCY_CODE, type FinancialSettlement } from '@invoria/utils';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_TABLE_COMPONENTS,
} from '@invoria/ui';

@Component({
  selector: 'app-settlements-tab',
  standalone: true,
  imports: [
    DatePipe,
    DecimalPipe,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    IV_TABLE_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './settlements-tab.component.html',
})
export class SettlementsTabComponent {
  settlements = input<FinancialSettlement[]>([]);
  currencyCode = input<string>(DEFAULT_CURRENCY_CODE);
  outstandingAmount = input<number>(0);
  entityName = input<string>('record');

  settleRequest = output<void>();

  protected readonly listIcon = ListChecks;
  protected readonly checkIcon = CheckCircle2;
  protected readonly emptyIcon = Inbox;

  readonly safeSettlements = computed(() =>
    [...(this.settlements() ?? [])].sort(
      (left: FinancialSettlement, right: FinancialSettlement) =>
        new Date(right.settledAt).getTime() - new Date(left.settledAt).getTime(),
    ),
  );

  readonly totalSettled = computed(() =>
    this.safeSettlements().reduce((accumulator, settlement) => accumulator + settlement.amount, 0),
  );

  readonly hasSettlements = computed(() => this.safeSettlements().length > 0);
}
