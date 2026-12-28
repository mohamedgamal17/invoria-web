import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import type { IvIcon } from '../common';

export type IvConfirmDialogSeverity =
  | 'success'
  | 'info'
  | 'warn'
  | 'danger'
  | 'help'
  | 'primary'
  | 'secondary'
  | 'contrast';

/** Options for a shared confirmation dialog. */
export interface IvConfirmDialogOptions {
  /** Dialog title, e.g. 'Delete Product'. */
  header: string;
  /** Dialog body question, e.g. 'Are you sure you want to delete "X"?'. */
  message: string;
  /** Severity of the accept button; omit for the default (primary) look. */
  severity?: IvConfirmDialogSeverity;
  /** Accept button label; defaults to 'Confirm'. */
  acceptLabel?: string;
  /** Reject button label; defaults to 'Cancel'. */
  rejectLabel?: string;
  /** Optional Lucide icon shown in the confirmation badge. */
  icon?: IvIcon;
}

export interface IvConfirmDialogState {
  options: IvConfirmDialogOptions;
  acceptLabel: string;
  rejectLabel: string;
  settle: (accepted: boolean) => void;
}

const DEFAULT_ACCEPT_LABEL = 'Confirm';
const DEFAULT_REJECT_LABEL = 'Cancel';

/**
 * App-wide confirmation dialog facade powered by Angular Signals and `<iv-dialog>`.
 * Features confirm destructive or state-changing actions through this service.
 *
 * `confirm()` resolves `true` when the user accepts and `false` when the
 * dialog is rejected or dismissed.
 */
@Injectable({ providedIn: 'root' })
export class IvConfirmDialogService {
  readonly activeRequest = signal<IvConfirmDialogState | null>(null);

  confirm(options: IvConfirmDialogOptions): Observable<boolean> {
    return new Observable<boolean>((observer) => {
      let settled = false;
      let requestState: IvConfirmDialogState;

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
