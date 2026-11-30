import type { IvCloseReason } from './common.types';

/**
 * Native DOM event outputs shared by all interactive `@invoria/ui` components.
 * Each output emits the corresponding native DOM event object.
 */
export interface IvInteractiveEvents {
  // Mouse events
  readonly click: MouseEvent;
  readonly dblclick: MouseEvent;
  readonly mouseenter: MouseEvent;
  readonly mouseleave: MouseEvent;
  readonly mousedown: MouseEvent;
  readonly mouseup: MouseEvent;

  // Focus events
  readonly focus: FocusEvent;
  readonly blur: FocusEvent;
  readonly focusin: FocusEvent;
  readonly focusout: FocusEvent;

  // Keyboard events
  readonly keydown: KeyboardEvent;
  readonly keyup: KeyboardEvent;
}

/**
 * Native DOM event outputs specific to form-control components.
 * These augment `IvInteractiveEvents` on `IvBaseFormControl` subclasses.
 */
export interface IvFormControlEvents {
  /** Raw native `input` event from the inner control element. */
  readonly nativeInput: Event;
  /** Raw native `change` event from the inner control element. */
  readonly nativeChange: Event;
}

/**
 * Lifecycle and dismissal events emitted by all overlay-family components.
 * These augment `IvInteractiveEvents` on `IvBaseOverlayComponent` subclasses.
 */
export interface IvOverlayEvents<TCloseReason extends string = IvCloseReason> {
  readonly beforeOpen: void;
  readonly opened: void;
  readonly beforeClose: TCloseReason;
  readonly closed: TCloseReason;
  readonly visibleChange: boolean;
  readonly outsideClick: PointerEvent;
  readonly backdropClick: MouseEvent;
  readonly escapeKeyClose: KeyboardEvent;
}
