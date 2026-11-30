import { computed, Directive, input, output, signal } from '@angular/core';
import { IvBaseComponent } from '../base-component/base-component.directive';

/**
 * Base for interactive components that support disabled and loading states.
 * Provides shared native DOM event outputs (click, dblclick, mouseenter,
 * mouseleave, mousedown, mouseup, focus, blur, focusin, focusout, keydown, keyup).
 */
@Directive()
export abstract class IvBaseInteractiveComponent extends IvBaseComponent {
  /** Whether the component is disabled. */
  disabled = input<boolean>(false);

  /** Whether the component is in a loading state. */
  loading = input<boolean>(false);

  /** Internal disabled flag set by `ControlValueAccessor.setDisabledState()`. */
  protected readonly disabledFromCva = signal(false);

  /** Effective disabled state combining the `disabled` input and CVA state. */
  readonly isDisabled = computed(() => this.disabled() || this.disabledFromCva());

  // ── Shared native DOM event outputs ──────────────────────────────────
  // eslint-disable-next-line @angular-eslint/no-output-native
  click = output<MouseEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  dblclick = output<MouseEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  mouseenter = output<MouseEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  mouseleave = output<MouseEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  mousedown = output<MouseEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  mouseup = output<MouseEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  focus = output<FocusEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  blur = output<FocusEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  focusin = output<FocusEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  focusout = output<FocusEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  keydown = output<KeyboardEvent>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  keyup = output<KeyboardEvent>();

  // ── Protected handler methods ────────────────────────────────────────

  /** Emits `click` if the component is not disabled. */
  protected handleClick(event: MouseEvent): void {
    if (!this.isDisabled()) {
      this.click.emit(event);
    }
  }

  /** Emits `dblclick` if the component is not disabled. */
  protected handleDblclick(event: MouseEvent): void {
    if (!this.isDisabled()) {
      this.dblclick.emit(event);
    }
  }

  /** Emits `mouseenter` (always, even when disabled — mirrors native behavior). */
  protected handleMouseenter(event: MouseEvent): void {
    this.mouseenter.emit(event);
  }

  /** Emits `mouseleave` (always, even when disabled — mirrors native behavior). */
  protected handleMouseleave(event: MouseEvent): void {
    this.mouseleave.emit(event);
  }

  /** Emits `mousedown` if the component is not disabled. */
  protected handleMousedown(event: MouseEvent): void {
    if (!this.isDisabled()) {
      this.mousedown.emit(event);
    }
  }

  /** Emits `mouseup` if the component is not disabled. */
  protected handleMouseup(event: MouseEvent): void {
    if (!this.isDisabled()) {
      this.mouseup.emit(event);
    }
  }

  /** Emits `focus`. */
  protected handleFocus(event: FocusEvent): void {
    this.focus.emit(event);
  }

  /** Emits `blur`. */
  protected handleBlur(event: FocusEvent): void {
    this.blur.emit(event);
  }

  /** Emits `keydown` if the component is not disabled. */
  protected handleKeydown(event: KeyboardEvent): void {
    if (!this.isDisabled()) {
      this.keydown.emit(event);
    }
  }

  /** Emits `keyup` if the component is not disabled. */
  protected handleKeyup(event: KeyboardEvent): void {
    if (!this.isDisabled()) {
      this.keyup.emit(event);
    }
  }

  /** Emits `focusin` (always, since it bubbles natively). */
  protected handleFocusin(event: FocusEvent): void {
    this.focusin.emit(event);
  }

  /** Emits `focusout` (always, since it bubbles natively). */
  protected handleFocusout(event: FocusEvent): void {
    this.focusout.emit(event);
  }
}
