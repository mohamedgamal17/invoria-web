import type { DestroyRef } from '@angular/core';

/**
 * Reusable show/hide delay controller for hover- or focus-triggered overlays
 * (tooltips, navigation submenus, hover cards). Automatically clears pending
 * timers when the owning component or directive is destroyed.
 */
export interface IvOverlayDelayController {
  scheduleShow(delayMs: number, callback: () => void): void;
  scheduleHide(delayMs: number, callback: () => void): void;
  clear(): void;
}

export function createOverlayDelayController(destroyRef: DestroyRef): IvOverlayDelayController {
  let showTimerId: ReturnType<typeof setTimeout> | null = null;
  let hideTimerId: ReturnType<typeof setTimeout> | null = null;

  const clear = (): void => {
    if (showTimerId !== null) {
      clearTimeout(showTimerId);
      showTimerId = null;
    }
    if (hideTimerId !== null) {
      clearTimeout(hideTimerId);
      hideTimerId = null;
    }
  };

  destroyRef.onDestroy(() => {
    clear();
  });

  return {
    scheduleShow(delayMs: number, callback: () => void): void {
      clear();
      const effectiveDelay = Math.max(0, delayMs);
      if (effectiveDelay === 0) {
        callback();
        return;
      }
      showTimerId = setTimeout(() => {
        showTimerId = null;
        callback();
      }, effectiveDelay);
    },
    scheduleHide(delayMs: number, callback: () => void): void {
      clear();
      const effectiveDelay = Math.max(0, delayMs);
      if (effectiveDelay === 0) {
        callback();
        return;
      }
      hideTimerId = setTimeout(() => {
        hideTimerId = null;
        callback();
      }, effectiveDelay);
    },
    clear,
  };
}
