import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Store } from '@ngrx/store';
import {
  ArrowLeft,
  CheckCircle2,
  LucideAngularModule,
  Pencil,
  RotateCcw,
  Undo2,
  Wallet,
} from 'lucide-angular';
import {
  IvConfirmDialogService,
  IV_ALERT_COMPONENTS,
  IV_BUTTON_COMPONENTS,
  IV_DIALOG_COMPONENTS,
  IV_PAGE_HEADER_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_TABS_COMPONENTS,
  IV_TOOLBAR_COMPONENTS,
  IvToastService,
  type IvButtonVariant,
  type IvTabValue,
} from '@invoria/ui';

import {
  canEditOrder,
  getAvailableOrderActions,
  getBeatingAction,
  ORDER_ACTION_UI,
  type OrderActionKey,
} from '@invoria/sales/orders/models/order-actions';
import { OrderStatus } from '@invoria/sales/orders/models/order.entity';
import { PaymentType } from '@invoria/sales/orders/models/order-payment.enums';
import { OrderDetailsLineItemsTabComponent } from '@invoria/sales/orders/components/order-details-line-items-tab/order-details-line-items-tab.component';
import { OrderDetailsPaymentTabComponent } from '@invoria/sales/orders/components/order-details-payment-tab/order-details-payment-tab.component';
import { OrderDetailsReturnItemsTabComponent } from '@invoria/sales/orders/components/order-details-return-items-tab/order-details-return-items-tab.component';
import { OrderSummaryCardComponent } from '@invoria/sales/orders/components/order-summary-card/order-summary-card.component';
import { AuditCardComponent } from '../../../../shared/audit-card/audit-card.component';
import { OrderProgressComponent } from '@invoria/sales/orders/components/order-progress/order-progress.component';
import { RecordPaymentDialogComponent } from '@invoria/sales/orders/components/record-payment-dialog/record-payment-dialog.component';
import { OrderReturnItemsDialogComponent } from '@invoria/sales/orders/components/order-return-items-dialog/order-return-items-dialog.component';
import { DEFAULT_CURRENCY_CODE, parseStringEnumTab, UrlStateService } from '@invoria/utils';
import type { CompleteOrderRequest } from '@invoria/sales/orders/models/complete-order.request';
import type { AddReturnItemsRequest } from '@invoria/sales/orders/models/add-return-items.request';
import type { RecordOrderPaymentRequest } from '@invoria/sales/orders/models/record-order-payment.request';
import type { OrderTransitionAction } from '@invoria/sales/orders/services/order-action.facade';
import { ORDER_DETAILS_ACTIONS } from '@invoria/sales/orders/store/order-details/order-details.actions';
import { OrderDetailsTab } from '@invoria/sales/orders/store/order-details/order-details.reducer';
import { orderDetailsSelectors } from '@invoria/sales/orders/store/order-details/order-details.selectors';

/**
 * Smart page (container) for order details. It owns only:
 * - the NgRx state mapping (selectors ? signals),
 * - the URL write adapter (`tab` query param via `replaceUrl`),
 * - presentation glue (dialogs, revision-snapshot comparison, confirmations,
 *   success toasts).
 * The URL *read* side lives in the `store/order-details-url` effects (NgRx
 * Router Store); all API calls live in the `store/order-details` slice.
 */
@Component({
  selector: 'app-order-details-page',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    OrderDetailsLineItemsTabComponent,
    OrderDetailsPaymentTabComponent,
    OrderDetailsReturnItemsTabComponent,
    OrderReturnItemsDialogComponent,
    OrderSummaryCardComponent,
    OrderProgressComponent,
    AuditCardComponent,
    RecordPaymentDialogComponent,
    RouterLink,
    IV_ALERT_COMPONENTS,
    IV_BUTTON_COMPONENTS,
    IV_DIALOG_COMPONENTS,
    IV_PAGE_HEADER_COMPONENTS,
    IV_SKELETON_COMPONENTS,
    IV_TABS_COMPONENTS,
    IV_TOOLBAR_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-details-page.component.html',
})
export class OrderDetailsPageComponent {
  readonly currencyCode = DEFAULT_CURRENCY_CODE;
  readonly tabs = OrderDetailsTab;
  private readonly store = inject(Store);
  private readonly confirmDialog = inject(IvConfirmDialogService);
  private readonly toastService = inject(IvToastService);
  protected readonly backIcon = ArrowLeft;
  protected readonly editIcon = Pencil;
  protected readonly undoIcon = Undo2;
  protected readonly walletIcon = Wallet;
  protected readonly checkCircleIcon = CheckCircle2;
  protected readonly retryIcon = RotateCcw;
  private readonly urlState = inject(UrlStateService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly orderId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: this.route.snapshot.paramMap.get('id') ?? '' },
  );

  // --- Details store (order + activeTab + transition requests) --------------
  readonly displayOrder = this.store.selectSignal(orderDetailsSelectors.selectOrder);
  readonly loading = this.store.selectSignal(orderDetailsSelectors.selectIsLoading);
  readonly errorDetail = this.store.selectSignal(orderDetailsSelectors.selectError);
  readonly activeTab = this.store.selectSignal(orderDetailsSelectors.selectActiveTab);
  readonly actionSaving = this.store.selectSignal(orderDetailsSelectors.selectIsSaving);

  private readonly savingSuccessNonce = this.store.selectSignal(
    orderDetailsSelectors.selectSuccessNonce,
  );
  private readonly lastAction = this.store.selectSignal(orderDetailsSelectors.selectLastAction);
  private readonly paymentSuccessNonce = this.store.selectSignal(
    orderDetailsSelectors.selectPaymentSuccessNonce,
  );

  // --- View-only signals ----------------------------------------------------
  readonly paymentDialogVisible = signal(false);
  readonly showCompleteOptionDialog = signal(false);
  readonly showReturnDialogOnComplete = signal(false);
  readonly returnSaving = signal(false);
  readonly paymentSaving = this.store.selectSignal(orderDetailsSelectors.selectIsPaymentSaving);

  readonly error = computed<string>(() => {
    if (!this.orderId()) return 'Missing order id.';
    if (this.loading()) return '';
    if (!this.displayOrder()) return this.errorDetail() || 'Failed to load order.';
    return '';
  });

  readonly availableActions = computed(() => {
    const order = this.displayOrder();
    if (!order) return [];
    return getAvailableOrderActions(order).filter(
      (action) => action !== 'edit' && action !== 'returnItems',
    );
  });

  readonly canRecordPayment = computed(() => {
    const order = this.displayOrder();
    return (
      !!order &&
      order.status === OrderStatus.Completed &&
      order.paymentType !== undefined &&
      order.paymentType !== null &&
      (order.amountOutstanding ?? 0) > 0.005
    );
  });

  private readonly revisionSnapshotKey = computed(
    () => `order_revision_snapshot_${this.orderId()}`,
  );

  readonly hasBeenEdited = computed(() => {
    const order = this.displayOrder();
    if (!order || order.status !== OrderStatus.Revision) return false;

    try {
      const raw = sessionStorage.getItem(this.revisionSnapshotKey());
      if (!raw) return false;
      const snapshot = JSON.parse(raw);

      if (order.netOfTotalOrderAmount !== snapshot.netOfTotalOrderAmount) return true;
      if (order.customerName !== snapshot.customerName) return true;
      if (order.items.length !== snapshot.items.length) return true;
      return order.items.some((item, index) => {
        const snapshotItem = snapshot.items[index];
        return (
          !snapshotItem ||
          item.quantity !== snapshotItem.quantity ||
          item.price !== snapshotItem.price
        );
      });
    } catch {
      return false;
    }
  });

  readonly returnSummary = computed(() => {
    const order = this.displayOrder();
    if (!order || order.status !== OrderStatus.Completed || !order.returnItems?.length) return null;
    return {
      count: order.returnItems.length,
      total: order.returnsTotal,
      returnId: order.returnId,
    };
  });

  readonly pulseTarget = computed(() => {
    const order = this.displayOrder();
    if (!order) return null;
    if (order.status === OrderStatus.Revision) {
      return this.hasBeenEdited() ? 'accept' : 'edit';
    }
    return getBeatingAction(order);
  });

  readonly canEdit = computed(() => {
    const order = this.displayOrder();
    return !!order && canEditOrder(order);
  });

  readonly actionUi = ORDER_ACTION_UI;

  constructor() {
    // Trigger the details state module whenever the `:id` param changes.
    effect(() => {
      const id = this.orderId();
      if (!id) {
        return;
      }
      untracked(() => this.store.dispatch(ORDER_DETAILS_ACTIONS.loadOrder({ orderId: id })));
    });

    effect(() => {
      const order = this.displayOrder();
      const key = this.revisionSnapshotKey();
      if (!order || !key) return;

      if (order.status === OrderStatus.Revision) {
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(
            key,
            JSON.stringify({
              items: order.items.map((item) => ({
                id: item.id,
                quantity: item.quantity,
                price: item.price,
              })),
              netOfTotalOrderAmount: order.netOfTotalOrderAmount,
              customerName: order.customerName,
            }),
          );
        }
      } else {
        sessionStorage.removeItem(key);
      }
    });

    // Success presentation replay: once per `recordActionSuccess`.
    let presentedNonce = -1;
    effect(() => {
      const nonce = this.savingSuccessNonce();
      if (nonce === presentedNonce) {
        return;
      }
      presentedNonce = nonce;
      if (nonce === 0) {
        return;
      }
      const action = untracked(this.lastAction);
      if (action === 'complete') {
        this.showCompleteSuccess();
      } else if (action) {
        this.toastService.success(`${ORDER_ACTION_UI[action].label} action completed.`, 'Success');
      }
    });

    // Payment success presentation: toast + close the record-payment dialog.
    let presentedPaymentNonce = -1;
    effect(() => {
      const nonce = this.paymentSuccessNonce();
      if (nonce === presentedPaymentNonce) {
        return;
      }
      presentedPaymentNonce = nonce;
      if (nonce === 0) {
        return;
      }
      this.paymentDialogVisible.set(false);
      this.toastService.success('Payment recorded successfully.', 'Success');
    });
  }

  backToList(): void {
    void this.router.navigate(['/orders']);
  }

  goToReturn(returnId: string): void {
    void this.router.navigate(['/returns', returnId]);
  }

  goToEdit(): void {
    const order = this.displayOrder();
    if (!order || !canEditOrder(order)) return;
    void this.router.navigate(['edit'], { relativeTo: this.route });
  }

  onRecordPayment(): void {
    const order = this.displayOrder();
    if (!order) return;
    this.store.dispatch(ORDER_DETAILS_ACTIONS.setActiveTab({ activeTab: OrderDetailsTab.Payment }));
    setTimeout(() => this.paymentDialogVisible.set(true));
  }

  recordPayment(request: RecordOrderPaymentRequest): void {
    const id = this.orderId();
    if (!id) return;
    this.store.dispatch(ORDER_DETAILS_ACTIONS.recordPayment({ orderId: id, body: request }));
  }

  onAction(action: OrderActionKey): void {
    if (action === 'edit' || action === 'returnItems') return;

    if (action === 'complete') {
      this.showCompleteOptionDialog.set(true);
      return;
    }

    const meta = ORDER_ACTION_UI[action as OrderTransitionAction];
    this.confirmDialog
      .confirm({
        header: 'Confirm Action',
        message: `Are you sure you want to ${meta.label
          .replace(/[^a-zA-Z ]/g, '')
          .trim()
          .toLowerCase()} this order?`,
        severity: meta.severity,
        acceptLabel: meta.label,
      })
      .subscribe((accepted) => {
        if (accepted) {
          this.recordAction(action as OrderTransitionAction);
        }
      });
  }

  onCompleteIncludeReturns(): void {
    this.showCompleteOptionDialog.set(false);
    this.showReturnDialogOnComplete.set(true);
  }

  onCompleteWithoutReturns(): void {
    this.showCompleteOptionDialog.set(false);
    this.recordAction('complete');
  }

  retry(): void {
    this.loadOrder();
  }

  actionButtonVariant(action: OrderActionKey): IvButtonVariant {
    if (action === 'edit' || action === 'returnItems') {
      return 'secondary';
    }
    const severity = this.actionUi[action].severity;
    if (severity === 'secondary' || severity === 'danger' || severity === 'warn') {
      return 'secondary';
    }
    return 'primary';
  }

  onTabChange(value: IvTabValue | null | undefined): void {
    if (value === undefined || value === null) {
      return;
    }
    const next =
      parseStringEnumTab(OrderDetailsTab, value, {
        overview: OrderDetailsTab.Summary,
        '': OrderDetailsTab.Summary,
      }) ?? OrderDetailsTab.Summary;
    this.store.dispatch(ORDER_DETAILS_ACTIONS.setActiveTab({ activeTab: next }));
    void this.urlState.replaceQueryParams(this.route, { tab: next });
  }

  loadOrder(): void {
    const id = this.orderId();
    if (!id) return;
    this.store.dispatch(ORDER_DETAILS_ACTIONS.refreshOrder({ orderId: id }));
  }

  onReturnSubmitComplete(request: AddReturnItemsRequest): void {
    this.showReturnDialogOnComplete.set(false);
    this.recordAction('complete', { returnItems: request.items });
  }

  onReturnDialogCancel(): void {
    this.showReturnDialogOnComplete.set(false);
  }

  private recordAction(action: OrderTransitionAction, body?: CompleteOrderRequest): void {
    const id = this.orderId();
    if (!id) return;
    this.store.dispatch(ORDER_DETAILS_ACTIONS.recordAction({ action, orderId: id, body }));
  }

  private showCompleteSuccess(): void {
    this.toastService.success('The order has been delivered successfully!', 'Order Completed!');
  }
}
