import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  forwardRef,
  input,
  model,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Check, LucideAngularModule, Minus } from 'lucide-angular';
import { IvBaseInteractiveComponent, type IvSize } from '../../../common';
import { IV_CHECKBOX_CONTEXT, type IvCheckboxContext } from '../checkbox-context';
import { IvCheckboxDescriptionComponent } from '../checkbox-description';
import type { IvCheckboxLabelPosition } from '../checkbox.types';

let nextCheckboxId = 0;

const CHECKBOX_ICON_SIZES: Record<IvSize, number> = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
};

/**
 * Composable Invoria checkbox primitive (`iv-checkbox`).
 * Project label and description with `<iv-checkbox-label>` and `<iv-checkbox-description>`.
 */
@Component({
  selector: 'iv-checkbox',
  standalone: true,
  imports: [LucideAngularModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IvCheckboxComponent),
      multi: true,
    },
    {
      provide: IV_CHECKBOX_CONTEXT,
      useFactory: (component: IvCheckboxComponent): IvCheckboxContext => ({
        required: component.required,
        descriptionId: component.descriptionDomId,
      }),
      deps: [forwardRef(() => IvCheckboxComponent)],
    },
  ],
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.tokens.scss', './checkbox.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-checkbox-host',
    '[attr.data-iv-checked]': 'checked() ? "true" : null',
    '[attr.data-iv-indeterminate]': 'indeterminate() ? "true" : null',
    '[attr.data-iv-disabled]': 'isDisabled() ? "true" : null',
  },
})
export class IvCheckboxComponent
  extends IvBaseInteractiveComponent
  implements ControlValueAccessor
{
  private readonly generatedId = `iv-checkbox-${++nextCheckboxId}`;
  private readonly descriptionSlot = contentChild(IvCheckboxDescriptionComponent);

  /** Two-way bindable checked state; emits `checkedChange` on updates. */
  checked = model<boolean>(false);

  /** Indeterminate visual state; cleared when the user toggles the checkbox. */
  indeterminate = model<boolean>(false);

  required = input<boolean>(false);
  size = input<IvSize>('md');
  labelPosition = input<IvCheckboxLabelPosition>('end');
  name = input<string | null>(null);
  valid = input<boolean | null>(null);

  protected readonly checkIcon = Check;
  protected readonly minusIcon = Minus;
  protected readonly iconSize = computed(() => CHECKBOX_ICON_SIZES[this.size()]);

  protected readonly inputId = computed(() => this.domId() ?? this.generatedId);
  readonly descriptionDomId = computed(() => `${this.inputId()}-description`);
  protected readonly activeDescriptionId = computed(() =>
    this.descriptionSlot() ? this.descriptionDomId() : null,
  );

  protected readonly wrapperClasses = computed(() => {
    const classes = [
      'iv-checkbox',
      `iv-checkbox--${this.size()}`,
      `iv-checkbox--label-${this.labelPosition()}`,
    ];

    if (this.checked()) {
      classes.push('iv-checkbox--checked');
    }
    if (this.indeterminate()) {
      classes.push('iv-checkbox--indeterminate');
    }
    if (this.isDisabled()) {
      classes.push('iv-checkbox--disabled');
    }
    if (this.valid() === false) {
      classes.push('iv-checkbox--invalid');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  private onChangeCallback: (nextChecked: boolean) => void = () => {};
  private onTouchedCallback: () => void = () => {};

  writeValue(incomingValue: boolean | null): void {
    this.checked.set(Boolean(incomingValue));
  }

  registerOnChange(onChange: (nextChecked: boolean) => void): void {
    this.onChangeCallback = onChange;
  }

  registerOnTouched(onTouched: () => void): void {
    this.onTouchedCallback = onTouched;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabledFromCva.set(isDisabled);
  }

  protected onNativeChange(event: Event): void {
    if (this.isDisabled()) {
      event.preventDefault();
      return;
    }

    const inputElement = event.target as HTMLInputElement;
    const nextChecked = this.indeterminate() ? true : inputElement.checked;

    if (this.indeterminate()) {
      this.indeterminate.set(false);
      inputElement.checked = true;
    }

    this.checked.set(nextChecked);
    this.onChangeCallback(nextChecked);
    this.onTouchedCallback();
  }

  protected override handleBlur(event: FocusEvent): void {
    this.onTouchedCallback();
    super.handleBlur(event);
  }
}
