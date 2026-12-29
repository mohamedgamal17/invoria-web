import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';

import { Store } from '@ngrx/store';
import { ArrowLeft, LucideAngularModule, RotateCcw } from 'lucide-angular';
import {
  IV_ALERT_COMPONENTS,
  IV_BUTTON_COMPONENTS,
  IV_PAGE_HEADER_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_TABS_COMPONENTS,
  IV_TOOLBAR_COMPONENTS,
  type IvTabValue,
} from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE, LOAD_STATUS, parseStringEnumTab, UrlStateService } from '@invoria/utils';
import { FinancialObligationOverviewCardComponent } from '@invoria/financial/components/financial-obligation-overview-card/financial-obligation-overview-card.component';
import { AuditCardComponent } from '../../../../shared/audit-card/audit-card.component';
import { SettleModalComponent } from '@invoria/financial/components/settle-modal/settle-modal.component';
import { SettlementsTabComponent } from '@invoria/financial/components/settlements-tab/settlements-tab.component';
import { RECEIVABLES_MUTATIONS_ACTIONS } from '@invoria/financial/receivables/store/receivables-mutations/receivables-mutations.actions';
import { receivablesMutationsFeature } from '@invoria/financial/receivables/store/receivables-mutations/receivables-mutations.reducer';
import { RECEIVABLE_DETAILS_ACTIONS } from '@invoria/financial/receivables/store/receivable-details/receivable-details.actions';
import { ReceivableDetailsTab } from '@invoria/financial/receivables/store/receivable-details/receivable-details.reducer';
import { receivableDetailsSelectors } from '@invoria/financial/receivables/store/receivable-details/receivable-details.selectors';

/**
 * Smart page (container) for receivable details. It owns only:
 * - the NgRx state mapping (selectors ? signals),
 * - the URL write adapter (`tab` query param via `replaceUrl`),
 * - presentation glue (navigation, settle modal intents).
 * The URL *read* side lives in the `store/receivable-details-url` effects
 * (NgRx Router Store); all API calls live in the `store/receivable-details`
 * and `store/receivables-mutations` state modules, including error
 * presentation (global `AppErrorEffects` toast) and the settle success
 * toast (mutations tap effect).
 */
@Component({
  selector: 'app-receivable-details-page',
  standalone: true,
  imports: [
    DatePipe,
    LucideAngularModule,
    IV_ALERT_COMPONENTS,
    IV_BUTTON_COMPONENTS,
    IV_PAGE_HEADER_COMPONENTS,
    IV_SKELETON_COMPONENTS,
    IV_TABS_COMPONENTS,
    IV_TOOLBAR_COMPONENTS,
    FinancialObligationOverviewCardComponent,
    SettlementsTabComponent,
    SettleModalComponent,
    AuditCardComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './receivable-details-page.component.html',
})
export class ReceivableDetailsPageComponent {
  readonly tabs = ReceivableDetailsTab;
  readonly currencyCode = DEFAULT_CURRENCY_CODE;
  protected readonly backIcon = ArrowLeft;
  protected readonly retryIcon = RotateCcw;

  private readonly store = inject(Store);
  private readonly urlState = inject(UrlStateService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  // --- Details store (receivable + activeTab + settle modal visibility) ---
  readonly receivable = this.store.selectSignal(receivableDetailsSelectors.selectReceivable);
  readonly loading = this.store.selectSignal(receivableDetailsSelectors.selectIsLoading);
  readonly requestError = this.store.selectSignal(receivableDetailsSelectors.selectError);
  readonly activeTab = this.store.selectSignal(receivableDetailsSelectors.selectActiveTab);
  readonly settleModalVisible = this.store.selectSignal(
    receivableDetailsSelectors.selectSettleModalVisible,
  );

  // --- Mutations store (settle request) ---
  private readonly settleRequest = this.store.selectSignal(
    receivablesMutationsFeature.selectSettleRequest,
  );
  readonly isSettling = computed(() => this.settleRequest().status === LOAD_STATUS.Loading);

  private readonly receivableId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: this.route.snapshot.paramMap.get('id') ?? '' },
  );

  /** Inline error card text; an empty route id short-circuits before the store is involved. */
  readonly error = computed<string>(() => {
    if (!this.receivableId()) return 'Missing receivable id.';
    return this.requestError() ?? '';
  });

  constructor() {
    // Trigger the details state module whenever the `:id` param changes.
    effect(() => {
      const receivableId = this.receivableId();
      if (!receivableId) {
        return;
      }
      untracked(() =>
        this.store.dispatch(RECEIVABLE_DETAILS_ACTIONS.loadReceivable({ receivableId })),
      );
    });
  }

  backToList(): void {
    void this.router.navigate(['/receivables']);
  }

  retry(): void {
    const receivableId = untracked(this.receivableId);
    if (!receivableId) {
      return;
    }
    this.store.dispatch(RECEIVABLE_DETAILS_ACTIONS.loadReceivable({ receivableId }));
  }

  onTabChange(value: IvTabValue | null | undefined): void {
    if (value === undefined || value === null) {
      return;
    }
    const next = parseStringEnumTab(ReceivableDetailsTab, value);
    if (next === null) {
      return;
    }
    this.store.dispatch(RECEIVABLE_DETAILS_ACTIONS.setActiveTab({ activeTab: next }));
    void this.urlState.replaceQueryParams(this.route, { tab: next });
  }

  openSettleModal(): void {
    this.store.dispatch(RECEIVABLE_DETAILS_ACTIONS.openSettleModal());
  }

  closeSettleModal(): void {
    this.store.dispatch(RECEIVABLE_DETAILS_ACTIONS.closeSettleModal());
  }

  /** Two-way bridge for the modal's `visible` model; the store owns the truth. */
  onSettleModalVisibleChange(visible: boolean): void {
    if (visible) {
      this.store.dispatch(RECEIVABLE_DETAILS_ACTIONS.openSettleModal());
      return;
    }
    this.store.dispatch(RECEIVABLE_DETAILS_ACTIONS.closeSettleModal());
  }

  onSettle(amount: number): void {
    const receivableId = untracked(this.receivableId);
    if (!receivableId || this.isSettling()) {
      return;
    }
    this.store.dispatch(RECEIVABLES_MUTATIONS_ACTIONS.settleReceivable({ receivableId, amount }));
  }
}
