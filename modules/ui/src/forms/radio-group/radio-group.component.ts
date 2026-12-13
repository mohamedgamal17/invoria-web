import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  model,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IvBaseInteractiveComponent, type IvSize } from '../../common';
import { IV_RADIO_GROUP_CONTEXT, type IvRadioGroupContext } from './radio-group-context';
import type { IvRadioOrientation } from './radio-group.types';

let nextRadioGroupId = 0;

/**
 * Custom Invoria radio group primitive (`iv-radio-group`).
 * Coordinates child `<iv-radio-option>` items with `orientation`, `disabled`,
 * `required`, `size`, two-way `value` binding, and `ControlValueAccessor`.
 */
@Component({
  selector: 'iv-radio-group',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IvRadioGroupComponent),
      multi: true,
    },
    {
      provide: IV_RADIO_GROUP_CONTEXT,
      useFactory: (group: IvRadioGroupComponent): IvRadioGroupContext => ({
        value: group.value,
        disabled: group.isDisabled,
        required: group.required,
        size: group.size,
        name: group.groupName,
        valid: group.valid,
        selectValue: (nextValue: unknown) => group.selectOption(nextValue),
        markTouched: () => group.markAsTouched(),
      }),
      deps: [forwardRef(() => IvRadioGroupComponent)],
    },
  ],
  templateUrl: './radio-group.component.html',
  styleUrls: ['./radio-group.tokens.scss', './radio-group.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-radio-group-host',
    '[attr.data-iv-orientation]': 'orientation()',
    '[attr.data-iv-disabled]': 'isDisabled() ? "true" : null',
  },
})
export class IvRadioGroupComponent<TValue = unknown>
  extends IvBaseInteractiveComponent
  implements ControlValueAccessor
{
  private readonly generatedName = `iv-radio-group-${++nextRadioGroupId}`;

  /** Two-way bindable selected value; emits `valueChange` on selection. */
  value = model<TValue | null>(null);

  orientation = input<IvRadioOrientation>('vertical');
  required = input<boolean>(false);
  size = input<IvSize>('md');
  name = input<string | null>(null);
  label = input<string>('');
  valid = input<boolean | null>(null);

  readonly groupName = computed(() => this.name() ?? this.generatedName);

  protected readonly groupClasses = computed(() => {
    const classes = [
      'iv-radio-group',
      `iv-radio-group--${this.orientation()}`,
      `iv-radio-group--${this.size()}`,
    ];

    if (this.isDisabled()) {
      classes.push('iv-radio-group--disabled');
    }
    if (this.valid() === false) {
      classes.push('iv-radio-group--invalid');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  private onChangeCallback: (nextValue: TValue | null) => void = () => {};
  private onTouchedCallback: () => void = () => {};

  writeValue(incomingValue: TValue | null): void {
    this.value.set(incomingValue ?? null);
  }

  registerOnChange(onChange: (nextValue: TValue | null) => void): void {
    this.onChangeCallback = onChange;
  }

  registerOnTouched(onTouched: () => void): void {
    this.onTouchedCallback = onTouched;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabledFromCva.set(isDisabled);
  }

  selectOption(nextValue: TValue): void {
    if (this.isDisabled()) {
      return;
    }

    this.value.set(nextValue);
    this.onChangeCallback(nextValue);
    this.onTouchedCallback();
  }

  markAsTouched(): void {
    this.onTouchedCallback();
  }
}
