import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { IvConfirmDialogService } from './confirm-dialog.service';

describe('IvConfirmDialogService', () => {
  let service: IvConfirmDialogService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [IvConfirmDialogService] });
    service = TestBed.inject(IvConfirmDialogService);
  });

  it('activates a request with default labels and resolves true when accepted', () => {
    const results: boolean[] = [];
    service
      .confirm({
        header: 'Delete Product',
        message: 'Sure?',
        severity: 'danger',
        acceptLabel: 'Delete',
      })
      .subscribe((accepted) => results.push(accepted));

    const active = service.activeRequest();
    expect(active).not.toBeNull();
    expect(active?.options.header).toBe('Delete Product');
    expect(active?.options.severity).toBe('danger');
    expect(active?.acceptLabel).toBe('Delete');
    expect(active?.rejectLabel).toBe('Cancel');

    service.accept();
    expect(results).toEqual([true]);
    expect(service.activeRequest()).toBeNull();
  });

  it('falls back to Confirm and Cancel labels when omitted', () => {
    service.confirm({ header: 'Reopen', message: 'Reopen for changes?' }).subscribe();

    expect(service.activeRequest()?.acceptLabel).toBe('Confirm');
    expect(service.activeRequest()?.rejectLabel).toBe('Cancel');
  });

  it('allows overriding rejectLabel', () => {
    service.confirm({ header: 'Reject', message: 'Reject this?', rejectLabel: 'Keep' }).subscribe();

    expect(service.activeRequest()?.rejectLabel).toBe('Keep');
  });

  it('resolves false when rejected', () => {
    const results: boolean[] = [];
    service
      .confirm({ header: 'Cancel order', message: 'Cancel?' })
      .subscribe((accepted) => results.push(accepted));

    service.reject();
    expect(results).toEqual([false]);
    expect(service.activeRequest()).toBeNull();
  });

  it('resolves false once when handleDialogHidden is called', () => {
    const results: boolean[] = [];
    service
      .confirm({ header: 'Cancel order', message: 'Cancel?' })
      .subscribe((accepted) => results.push(accepted));

    service.handleDialogHidden();
    service.handleDialogHidden();
    expect(results).toEqual([false]);
  });

  it('clears the pending confirmation when unsubscribed', () => {
    const results: boolean[] = [];
    const subscription = service
      .confirm({ header: 'Cancel order', message: 'Cancel?' })
      .subscribe((accepted) => results.push(accepted));
    subscription.unsubscribe();

    expect(service.activeRequest()).toBeNull();
    service.handleDialogHidden();
    expect(results).toEqual([]);
  });

  it('supports sequential confirmations', () => {
    const results: boolean[] = [];
    service
      .confirm({ header: 'First', message: 'First?' })
      .subscribe((accepted) => results.push(accepted));
    service.accept();

    service
      .confirm({ header: 'Second', message: 'Second?' })
      .subscribe((accepted) => results.push(accepted));
    service.reject();

    expect(results).toEqual([true, false]);
  });
});
