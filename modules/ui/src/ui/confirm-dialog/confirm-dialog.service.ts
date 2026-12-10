import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import type { CompositeIconInput } from '../_shared/icon-resolver';

export type ConfirmDialogSeverity =
  | 'success'
  | 'info'
  | 'warn'
  | 'danger'
  | 'help'
  | 'primary'
  | 'secondary'
  | 'contrast';

/** Options for a shared confirmation dialog. */
export interface ConfirmDialogOptions {
  /** Dialog title, e.g. 'Delete Product'. */
  header: string;
  /** Dialog body question, e.g. 'Are you sure you want to delete "X"?'. */
  message: string;
  /** Severity of the accept button; omit for the default (primary) look. */
  severity?: ConfirmDialogSeverity;
  /** Accept button label; defaults to 'Confirm'. */
  acceptLabel?: string;
  /** Reject button label; defaults to 'Cancel'. */
  rejectLabel?: string;
  /** Optional Lucide `IvIcon` or legacy `'pi pi-*'` icon string. */
  icon?: CompositeIconInput;
}

export interface ActiveConfirmDialogState {
  options: ConfirmDialogOptions;
  acceptLabel: string;
  rejectLabel: string;
  settle: (accepted: boolean) => void;
}

const DEFAULT_ACCEPT_LABEL = 'Confirm';
const DEFAULT_REJECT_LABEL = 'Cancel';

/**
 * App-wide confirmation dialog facade powered by Angular Signals and `<iv-dialog>`.
 * Features confirm destructive or state-changing actions through this service
 * without relying on PrimeNG's `ConfirmationService`.
 *
 * `confirm()` resolves `true` when the user accepts and `false` when the
 * dialog is rejected or dismissed.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release.
 */
@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  readonly activeRequest = signal<ActiveConfirmDialogState | null>(null);

  confirm(options: ConfirmDialogOptions): Observable<boolean> {
    return new Observable<boolean>((observer) => {
      let settled = false;
      let requestState: ActiveConfirmDialogState;

      const settleResult = (accepted: boolean): void => {
        if (settled) {
          return;
        }
        settled = true;
        if (this.activeRequest() === requestState) {
          this.activeRequest.set(null);
        }
        observer.next(accepted);
        observer.complete();
      };

      requestState = {
        options,
        acceptLabel: options.acceptLabel ?? DEFAULT_ACCEPT_LABEL,
        rejectLabel: options.rejectLabel ?? DEFAULT_REJECT_LABEL,
        settle: settleResult,
      };

      this.activeRequest.set(requestState);

      return () => {
        if (this.activeRequest() === requestState) {
          this.activeRequest.set(null);
        }
      };
    });
  }

  accept(): void {
    this.activeRequest()?.settle(true);
  }

  reject(): void {
    this.activeRequest()?.settle(false);
  }

  /** Settles any pending confirmation as rejected when the dialog closes unexpectedly. */
  handleDialogHidden(): void {
    this.activeRequest()?.settle(false);
  }
}
