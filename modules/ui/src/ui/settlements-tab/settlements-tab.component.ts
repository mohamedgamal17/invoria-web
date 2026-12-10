import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CheckCircle2, Inbox, ListChecks, LucideAngularModule } from 'lucide-angular';
import { DEFAULT_CURRENCY_CODE, type FinancialSettlement } from '@invoria/utils';
import { IvButtonComponent } from '../../button';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import { SurfaceCardComponent } from '../surface-card/surface-card.component';

/**
 * Settlement history table with totals and empty state built on `@invoria/ui` primitives.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release.
 */
@Component({
  selector: 'app-settlements-tab',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    IvButtonComponent,
    SurfaceCardComponent,
    EmptyStateComponent,
  ],
  styleUrl: '../_shared/composite-patterns.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './settlements-tab.component.html',
})
export class SettlementsTabComponent {
  settlements = input<FinancialSettlement[]>([]);
  currencyCode = input<string>(DEFAULT_CURRENCY_CODE);
  /** Outstanding amount of the parent obligation; 0 hides the settle action. */
  outstandingAmount = input<number>(0);
  /** Display noun in the empty state (e.g., 'payable', 'receivable'). */
  entityName = input<string>('record');

  /** Emitted when the user wants to open the settle modal. */
  settleRequest = output<void>();

  protected readonly listIcon = ListChecks;
  protected readonly checkIcon = CheckCircle2;
  protected readonly emptyIcon = Inbox;

  /** Newest first, so freshly recorded settlements appear at the top. */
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
