import { computed, Directive, input, model, output } from '@angular/core';
import type { ControlValueAccessor } from '@angular/forms';
import { CircleAlert, CircleCheck, LoaderCircle, X } from 'lucide-angular';
import type { IvIcon } from '../common.types';
import {
  IV_INPUT_ICON_SIZES,
  type IvInputIconPosition,
  type IvInputSize,
} from './form-control.types';
import { IvBaseInteractiveComponent } from '../base-interactive/base-interactive.directive';

/**
 * Abstract base for form-control components (inputs, selects, pickers).
 * Centralizes shared Signal I/O, `ControlValueAccessor` state, validation styling,
 * icon adornments, loading spinner, readonly, and clearable behavior.
 *
 * The DOM `id` for the inner control element is provided by the inherited `domId`
 * input from `IvBaseComponent` (via `IvBaseInteractiveComponent`).
 */
@Directive()
export abstract class IvBaseFormControl<TValue>
  extends IvBaseInteractiveComponent
  implements ControlValueAccessor
{
  abstract value: ReturnType<typeof model<TValue>>;

  size = input<IvInputSize>('md');
  placeholder = input<string>('');
  readonly = input<boolean>(false);
  valid = input<boolean | null>(null);
  icon = input<IvIcon | null>(null);
  iconPos = input<IvInputIconPosition>('start');
  clearable = input<boolean>(false);

  cleared = output<void>();

  /** Fires when the inner control's native `input` event occurs (each keystroke / IME). */
  nativeInput = output<Event>();

  /** Fires when the inner control's native `change` event commits a value (blur / Enter). */
  nativeChange = output<Event>();

  protected readonly loaderIcon = LoaderCircle;
  protected readonly clearIcon = X;
  protected readonly validIcon = CircleCheck;
  protected readonly invalidIcon = CircleAlert;

  protected onChangeCallback: (nextValue: TValue) => void = () => {};
  protected onTouchedCallback: () => void = () => {};

  protected readonly iconSize = computed(() => IV_INPUT_ICON_SIZES[this.size()]);

  protected readonly showValidIcon = computed(() => this.valid() === true);

  protected readonly showInvalidIcon = computed(() => this.valid() === false);

  protected readonly showClearButton = computed(
    () =>
      this.clearable() &&
      !this.isDisabled() &&
      !this.readonly() &&
      !this.loading() &&
      this.isFilled(),
  );

  protected abstract isFilled(): boolean;
  protected abstract emptyValue(): TValue;

  writeValue(incomingValue: TValue): void {
    this.value.set(incomingValue ?? this.emptyValue());
  }

  registerOnChange(onChange: (nextValue: TValue) => void): void {
    this.onChangeCallback = onChange;
  }

  registerOnTouched(onTouched: () => void): void {
    this.onTouchedCallback = onTouched;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabledFromCva.set(isDisabled);
  }

  protected emitValueChange(nextValue: TValue): void {
    this.value.set(nextValue);
    this.onChangeCallback(nextValue);
  }

  protected override handleFocus(event: FocusEvent): void {
    super.handleFocus(event);
  }

  protected override handleBlur(event: FocusEvent): void {
    this.onTouchedCallback();
    super.handleBlur(event);
  }

  /** Called by subclass templates on the inner control's native `input` event. */
  protected handleNativeInput(event: Event): void {
    this.nativeInput.emit(event);
  }

  /** Called by subclass templates on the inner control's native `change` event. */
  protected handleNativeChange(event: Event): void {
    this.nativeChange.emit(event);
  }
}
