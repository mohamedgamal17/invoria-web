import { Directive, input, output } from '@angular/core';
import type { IvCloseReason } from '../common.types';
import { IvBaseInteractiveComponent } from '../base-interactive/base-interactive.directive';

/**
 * Base for overlay/popup components that support Escape/outside-click/backdrop
 * dismissal and full open/close lifecycle events.
 *
 * ### Lifecycle order
 * **Open:** `beforeOpen` → portal attach → `opened` → `visibleChange(true)`
 * **Close:** `beforeClose(reason)` → animation → `closed(reason)` → `visibleChange(false)`
 *
 * ### Dismissal events
 * `outsideClick`, `backdropClick`, and `escapeKeyClose` emit the raw DOM event.
 * Consumers can call `$event.preventDefault()` to veto auto-close.
 */
@Directive()
export abstract class IvBaseOverlayComponent<
  TCloseReason extends string = IvCloseReason,
> extends IvBaseInteractiveComponent {
  // ── Configuration inputs ───────────────────────────────────────────
  closeOnEscape = input<boolean>(true);
  closeOnOutsideClick = input<boolean>(true);
  closeOnBackdropClick = input<boolean>(true);

  // ── Lifecycle outputs ──────────────────────────────────────────────

  /** Fires synchronously *before* the overlay starts its open transition. */
  beforeOpen = output<void>();

  /** Fires after the overlay has fully opened (portal attached, positioned). */
  opened = output<void>();

  /** Fires synchronously *before* the overlay starts its close transition. */
  beforeClose = output<TCloseReason>();

  /** Fires after the close animation finishes and the portal is detached. */
  closed = output<TCloseReason>();

  /** Fires when the visible state changes — `true` on open, `false` on close. */
  visibleChange = output<boolean>();

  // ── Dismissal event outputs ────────────────────────────────────────

  /**
   * Fires when the user clicks outside the overlay panel.
   * Call `$event.preventDefault()` in the handler to cancel auto-close.
   */
  outsideClick = output<PointerEvent>();

  /**
   * Fires when the user clicks the backdrop.
   * Call `$event.preventDefault()` in the handler to cancel auto-close.
   */
  backdropClick = output<MouseEvent>();

  /**
   * Fires when the user presses Escape while this overlay is topmost.
   * Call `$event.preventDefault()` in the handler to cancel auto-close.
   */
  escapeKeyClose = output<KeyboardEvent>();
}
