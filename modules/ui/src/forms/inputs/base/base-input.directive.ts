import { computed, Directive, input, model, output, signal } from '@angular/core';
import type { ControlValueAccessor } from '@angular/forms';
import { CircleAlert, CircleCheck, LoaderCircle, X } from 'lucide-angular';
import type { IvIcon } from '../../../common/common.types';
import { IV_INPUT_ICON_SIZES, type IvInputIconPosition, type IvInputSize } from './input.types';

/**
 * Abstract base directive for `@invoria/ui` input primitives (`iv-text-input`, `iv-number-input`).
 * Centralizes shared Signal I/O, `ControlValueAccessor` state, validation styling,
 * icon/affix adornments, loading spinner, readonly, and clearable behavior.
 */
@Directive()
export abstract class IvBaseInputDirective<TValue> implements ControlValueAccessor {
  abstract value: ReturnType<typeof model<TValue>>;

  size = input<IvInputSize>('md');
  placeholder = input<string>('');
  disabled = input<boolean>(false);
  readonly = input<boolean>(false);
  valid = input<boolean | null>(null);
  loading = input<boolean>(false);
  loadingPos = input<IvInputIconPosition>('end');
  icon = input<IvIcon | null>(null);
  iconPos = input<IvInputIconPosition>('start');
  clearable = input<boolean>(false);
  prefix = input<string>('');
  suffix = input<string>('');
  inputId = input<string | null>(null);
  name = input<string | null>(null);
  autocomplete = input<string | null>(null);
  styleClass = input<string>('');
  ariaLabel = input<string>('');

  cleared = output<void>();
  focused = output<FocusEvent>();
  blurred = output<FocusEvent>();

  protected readonly loaderIcon = LoaderCircle;
  protected readonly clearIcon = X;
  protected readonly validIcon = CircleCheck;
  protected readonly invalidIcon = CircleAlert;

  private readonly disabledFromCva = signal(false);
  private onChangeCallback: (nextValue: TValue) => void = () => {};
  private onTouchedCallback: () => void = () => {};

  readonly isDisabled = computed(() => this.disabled() || this.disabledFromCva());

  protected readonly iconSize = computed(() => IV_INPUT_ICON_SIZES[this.size()]);

  protected readonly showStartSpinner = computed(
    () => this.loading() && this.loadingPos() === 'start',
  );

  protected readonly showEndSpinner = computed(() => this.loading() && this.loadingPos() === 'end');

  protected readonly showStartIcon = computed(
    () => this.icon() !== null && this.iconPos() === 'start',
  );

  protected readonly showEndIcon = computed(() => this.icon() !== null && this.iconPos() === 'end');

  protected readonly showValidIcon = computed(() => this.valid() === true);

  protected readonly showInvalidIcon = computed(() => this.valid() === false);

  protected readonly showClearButton = computed(
    () =>
      this.clearable() &&
      !this.isDisabled() &&
      !this.readonly() &&
      !this.loading() &&
      this.hasValue(),
  );

  protected readonly containerClasses = computed(() => {
    const classes = ['iv-input', `iv-input--${this.size()}`];

    if (this.valid() === true) {
      classes.push('iv-input--valid');
    } else if (this.valid() === false) {
      classes.push('iv-input--invalid');
    }
    if (this.readonly()) {
      classes.push('iv-input--readonly');
    }
    if (this.isDisabled()) {
      classes.push('iv-input--disabled');
    }
    if (this.loading()) {
      classes.push('iv-input--loading');
    }

    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  protected abstract hasValue(): boolean;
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

  protected handleFocus(event: FocusEvent): void {
    this.focused.emit(event);
  }

  protected handleBlur(event: FocusEvent): void {
    this.onTouchedCallback();
    this.blurred.emit(event);
  }

  protected onClearClick(): void {
    if (this.isDisabled() || this.readonly() || this.loading()) {
      return;
    }
    this.emitValueChange(this.emptyValue());
    this.onTouchedCallback();
    this.cleared.emit();
  }
}
