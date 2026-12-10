import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import type { IvToastItem, IvToastOptions } from './toast.types';

const DEFAULT_TOAST_LIFE_MS = 4000;
let nextToastInstanceId = 0;

interface ToastTimerState {
  timerId: ReturnType<typeof setTimeout> | null;
  remainingMs: number;
  startedAt: number;
}

/**
 * Signal-backed toast notification service (`IvToastService`).
 * Supports severity helpers (`success`, `info`, `warning`, `error`), channel `key`
 * filtering, auto-dismiss timers, and pause/resume on hover.
 */
@Injectable({ providedIn: 'root' })
export class IvToastService {
  private readonly destroyRef = inject(DestroyRef);
  private readonly itemsSignal = signal<readonly IvToastItem[]>([]);
  private readonly timers = new Map<string, ToastTimerState>();

  readonly items = this.itemsSignal.asReadonly();

  constructor() {
    this.destroyRef.onDestroy(() => {
      for (const timerState of this.timers.values()) {
        if (timerState.timerId !== null) {
          clearTimeout(timerState.timerId);
        }
      }
      this.timers.clear();
    });
  }

  show(options: IvToastOptions): string {
    const toastId = options.id ?? `iv-toast-${++nextToastInstanceId}`;
    const lifeMs = options.lifeMs ?? DEFAULT_TOAST_LIFE_MS;
    const sticky = options.sticky ?? lifeMs <= 0;

    const item: IvToastItem = {
      id: toastId,
      key: options.key ?? null,
      severity: options.severity ?? 'info',
      summary: options.summary ?? '',
      detail: options.detail,
      lifeMs,
      sticky,
      closable: options.closable ?? true,
      icon: options.icon ?? null,
    };

    this.clearTimer(toastId);
    this.itemsSignal.update((currentItems) => [
      ...currentItems.filter((existing) => existing.id !== toastId),
      item,
    ]);

    if (!item.sticky) {
      this.startTimer(toastId, item.lifeMs);
    }

    return toastId;
  }

  success(detail: string, summary = 'Success', extra: Partial<IvToastOptions> = {}): string {
    return this.show({ ...extra, severity: 'success', summary, detail });
  }

  info(detail: string, summary = 'Info', extra: Partial<IvToastOptions> = {}): string {
    return this.show({ ...extra, severity: 'info', summary, detail });
  }

  warning(detail: string, summary = 'Warning', extra: Partial<IvToastOptions> = {}): string {
    return this.show({ ...extra, severity: 'warning', summary, detail });
  }

  error(detail: string, summary = 'Error', extra: Partial<IvToastOptions> = {}): string {
    return this.show({ ...extra, severity: 'danger', summary, detail });
  }

  dismiss(toastId: string): void {
    this.clearTimer(toastId);
    this.itemsSignal.update((currentItems) =>
      currentItems.filter((existing) => existing.id !== toastId),
    );
  }

  clear(key?: string): void {
    const currentItems = this.itemsSignal();
    if (key === undefined) {
      for (const item of currentItems) {
        this.clearTimer(item.id);
      }
      this.itemsSignal.set([]);
      return;
    }

    for (const item of currentItems) {
      if (item.key === key) {
        this.clearTimer(item.id);
      }
    }
    this.itemsSignal.update((items) => items.filter((item) => item.key !== key));
  }

  pause(toastId: string): void {
    const timerState = this.timers.get(toastId);
    if (!timerState || timerState.timerId === null) {
      return;
    }

    clearTimeout(timerState.timerId);
    const elapsed = Date.now() - timerState.startedAt;
    timerState.remainingMs = Math.max(0, timerState.remainingMs - elapsed);
    timerState.timerId = null;
  }

  resume(toastId: string): void {
    const timerState = this.timers.get(toastId);
    if (!timerState || timerState.timerId !== null) {
      return;
    }

    if (timerState.remainingMs <= 0) {
      this.dismiss(toastId);
      return;
    }
    this.startTimer(toastId, timerState.remainingMs);
  }

  private startTimer(toastId: string, durationMs: number): void {
    const timerId = setTimeout(() => {
      this.dismiss(toastId);
    }, durationMs);

    this.timers.set(toastId, {
      timerId,
      remainingMs: durationMs,
      startedAt: Date.now(),
    });
  }

  private clearTimer(toastId: string): void {
    const timerState = this.timers.get(toastId);
    if (timerState?.timerId !== null && timerState?.timerId !== undefined) {
      clearTimeout(timerState.timerId);
    }
    this.timers.delete(toastId);
  }
}
