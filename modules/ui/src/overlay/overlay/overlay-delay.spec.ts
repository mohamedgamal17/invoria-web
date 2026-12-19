import { type DestroyRef } from '@angular/core';
import { vi } from 'vitest';
import { createOverlayDelayController } from './overlay-delay';

function createMockDestroyRef(): { destroyRef: DestroyRef; triggerDestroy: () => void } {
  const callbacks: (() => void)[] = [];
  return {
    destroyRef: {
      onDestroy: (callback: () => void) => {
        callbacks.push(callback);
        return () => {};
      },
    } as DestroyRef,
    triggerDestroy: () => {
      for (const callback of callbacks) {
        callback();
      }
    },
  };
}

describe('createOverlayDelayController', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('invokes show and hide callbacks synchronously when delay is 0', () => {
    const { destroyRef } = createMockDestroyRef();
    const controller = createOverlayDelayController(destroyRef);
    const onShow = vi.fn();
    const onHide = vi.fn();

    controller.scheduleShow(0, onShow);
    expect(onShow).toHaveBeenCalledTimes(1);

    controller.scheduleHide(0, onHide);
    expect(onHide).toHaveBeenCalledTimes(1);
  });

  it('cancels a pending show when hide or clear is scheduled', () => {
    const { destroyRef } = createMockDestroyRef();
    const controller = createOverlayDelayController(destroyRef);
    const onShow = vi.fn();
    const onHide = vi.fn();

    controller.scheduleShow(150, onShow);
    vi.advanceTimersByTime(100);
    controller.scheduleHide(50, onHide);

    vi.advanceTimersByTime(50);
    expect(onShow).not.toHaveBeenCalled();
    expect(onHide).toHaveBeenCalledTimes(1);
  });

  it('clears pending timers when DestroyRef triggers destroy', () => {
    const { destroyRef, triggerDestroy } = createMockDestroyRef();
    const controller = createOverlayDelayController(destroyRef);
    const onShow = vi.fn();

    controller.scheduleShow(200, onShow);
    triggerDestroy();
    vi.advanceTimersByTime(300);

    expect(onShow).not.toHaveBeenCalled();
  });
});
