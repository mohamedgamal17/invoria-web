import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, finalize, map, of, take } from 'rxjs';
import { ArrowLeft, LucideAngularModule, RotateCcw } from 'lucide-angular';
import {
  IvConfirmDialogService,
  IV_ALERT_COMPONENTS,
  IV_BUTTON_COMPONENTS,
  IV_PAGE_HEADER_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_TOOLBAR_COMPONENTS,
  IvToastService,
  type IvButtonVariant,
} from '@invoria/ui';

import { presentApiError } from '@invoria/core';
import { ReturnsApiService } from '@invoria/sales/returns/services/returns-api.service';
import type { Return } from '@invoria/sales/returns/models/return.entity';
import {
  ReturnActionFacade,
  type ReturnTransitionAction,
} from '@invoria/sales/returns/services/return-action.facade';
import {
  getAvailableReturnActions,
  getPrimaryReturnAction,
  RETURN_ACTION_UI,
  type ReturnActionKey,
} from '@invoria/sales/returns/models/return-actions';
import { returnStatusUserLabel } from '@invoria/sales/returns/models/return-status.enum';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';

import { ReturnDetailsInfoComponent } from '@invoria/sales/returns/components/return-details-info/return-details-info.component';
import { ReturnDetailsLinesComponent } from '@invoria/sales/returns/components/return-details-lines/return-details-lines.component';
import { ReturnProgressComponent } from '@invoria/sales/returns/components/return-progress/return-progress.component';
import { AuditCardComponent } from '../../../../shared/audit-card/audit-card.component';

@Component({
  selector: 'app-return-details-page',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    IV_ALERT_COMPONENTS,
    IV_BUTTON_COMPONENTS,
    IV_PAGE_HEADER_COMPONENTS,
    IV_SKELETON_COMPONENTS,
    IV_TOOLBAR_COMPONENTS,
    ReturnDetailsInfoComponent,
    ReturnDetailsLinesComponent,
    ReturnProgressComponent,
    AuditCardComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './return-details-page.component.html',
})
export class ReturnDetailsPageComponent {
  readonly currencyCode = DEFAULT_CURRENCY_CODE;
  private readonly returnsApi = inject(ReturnsApiService);
  private readonly returnActionFacade = inject(ReturnActionFacade);
  private readonly confirmDialog = inject(IvConfirmDialogService);
  private readonly toastService = inject(IvToastService);
  protected readonly backIcon = ArrowLeft;
  protected readonly retryIcon = RotateCcw;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly returnId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: this.route.snapshot.paramMap.get('id') ?? '' },
  );

  readonly actionSaving = signal(false);

  readonly returnResource = rxResource<Return | null, string>({
    params: () => this.returnId(),
    defaultValue: null,
    stream: ({ params: id }) => {
      if (!id) {
        this.toastService.error('Missing return id.', 'Error');
        return of(null);
      }
      return this.returnsApi.getReturn(id).pipe(
        map((response) => {
          if (!response.isSuccess || !response.result) {
            this.showApiError(response.error);
            return null;
          }
          return response.result;
        }),
        catchError((error: unknown) => {
          this.showApiError(error);
          return of(null);
        }),
      );
    },
  });

  readonly displayReturn = linkedSignal({
    source: () => this.returnResource.value(),
    computation: (returnedOrder) => (returnedOrder ? { ...returnedOrder } : null),
  });

  readonly error = computed<string>(() => {
    if (!this.returnId()) return 'Missing return id.';
    if (this.returnResource.isLoading()) return '';
    if (!this.displayReturn()) return 'Failed to load return.';
    return '';
  });

  readonly availableActions = computed(() => {
    const ret = this.displayReturn();
    if (!ret) return [];
    return getAvailableReturnActions(ret);
  });

  readonly pulseTarget = computed(() => {
    const ret = this.displayReturn();
    if (!ret) return null;
    return getPrimaryReturnAction(ret);
  });

  readonly RETURN_ACTION_UI = RETURN_ACTION_UI;
  readonly returnStatusUserLabel = returnStatusUserLabel;

  backToList(): void {
    void this.router.navigate(['/returns']);
  }

  onAction(action: ReturnActionKey): void {
    const meta = this.returnActionFacade.meta(action);
    this.confirmDialog
      .confirm({
        header: 'Confirm Action',
        message: `Are you sure you want to ${meta.label
          .replace(/[^a-zA-Z ]/g, '')
          .trim()
          .toLowerCase()} this return?`,
        severity: meta.severity,
        acceptLabel: meta.label,
      })
      .subscribe((accepted) => {
        if (accepted) {
          this.executeAction(action);
        }
      });
  }

  retry(): void {
    this.returnResource.reload();
  }

  actionButtonVariant(action: ReturnActionKey): IvButtonVariant {
    const severity = this.RETURN_ACTION_UI[action].severity;
    if (severity === 'secondary' || severity === 'danger' || severity === 'warn') {
      return 'secondary';
    }
    return 'primary';
  }

  private executeAction(action: ReturnTransitionAction): void {
    const id = this.returnId();
    if (!id) return;

    this.actionSaving.set(true);
    this.returnActionFacade
      .execute(action, id)
      .pipe(
        take(1),
        finalize(() => this.actionSaving.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (!response.isSuccess || !response.result) {
            this.presentToast(presentApiError(response.error).toast);
            return;
          }
          this.displayReturn.set(response.result);
          this.toastService.success(
            `${this.returnActionFacade.meta(action).label} action completed.`,
            'Success',
          );
        },
        error: (error: unknown) => {
          this.presentToast(presentApiError(error).toast);
        },
      });
  }

  private showApiError(error: unknown): void {
    const presentation = presentApiError(error);
    this.presentToast(presentation.toast);
    if (presentation.routeTarget) {
      void this.router.navigate([presentation.routeTarget]);
    }
  }

  private presentToast(toast: { severity: 'error' | 'warn'; summary: string; detail: string }): void {
    if (toast.severity === 'warn') {
      this.toastService.warning(toast.detail, toast.summary);
    } else {
      this.toastService.error(toast.detail, toast.summary);
    }
  }
}
