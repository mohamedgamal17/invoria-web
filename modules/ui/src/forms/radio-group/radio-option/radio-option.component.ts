import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { IvBaseInteractiveComponent, type IvSize } from '../../../common';
import { IV_RADIO_GROUP_CONTEXT } from '../radio-group-context';
import type { IvRadioLabelPosition } from '../radio-group.types';

let nextRadioOptionId = 0;

/**
 * Custom Invoria radio option primitive (`iv-radio-option`).
 * Typically used inside `<iv-radio-group>`, inheriting group `name`, `size`,
 * `disabled`, `required`, and selection state via `IV_RADIO_GROUP_CONTEXT`.
 */
@Component({
  selector: 'iv-radio-option',
  standalone: true,
  templateUrl: './radio-option.component.html',
  styleUrls: ['../radio-group.tokens.scss', './radio-option.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-radio-option-host',
    '[attr.data-iv-checked]': 'isChecked() ? "true" : null',
    '[attr.data-iv-disabled]': 'effectiveDisabled() ? "true" : null',
  },
})
export class IvRadioOptionComponent<TValue = unknown> extends IvBaseInteractiveComponent {
  private readonly generatedId = `iv-radio-option-${++nextRadioOptionId}`;
  private readonly groupContext = inject(IV_RADIO_GROUP_CONTEXT, { optional: true });

  value = input.required<TValue>();
  label = input<string>('');
  description = input<string>('');
  size = input<IvSize | null>(null);
  labelPosition = input<IvRadioLabelPosition>('end');

  protected readonly inputId = computed(() => this.domId() ?? this.generatedId);
  protected readonly descriptionId = computed(() =>
    this.description() ? `${this.inputId()}-description` : null,
  );

  protected readonly effectiveSize = computed<IvSize>(
    () => this.size() ?? this.groupContext?.size() ?? 'md',
  );

  protected readonly effectiveDisabled = computed<boolean>(
    () => this.isDisabled() || (this.groupContext?.disabled() ?? false),
  );

  protected readonly effectiveRequired = computed<boolean>(
    () => this.groupContext?.required() ?? false,
  );

  protected readonly groupName = computed<string>(
    () => this.groupContext?.name() ?? this.generatedId,
  );

  protected readonly isChecked = computed<boolean>(() =>
    this.groupContext ? Object.is(this.groupContext.value(), this.value()) : false,
  );

  protected readonly isInvalid = computed<boolean>(
    () => this.groupContext?.valid() === false,
  );

  protected readonly wrapperClasses = computed(() => {
    const classes = [
      'iv-radio-option',
      `iv-radio-option--${this.effectiveSize()}`,
      `iv-radio-option--label-${this.labelPosition()}`,
    ];

    if (this.isChecked()) {
      classes.push('iv-radio-option--checked');
    }
    if (this.effectiveDisabled()) {
      classes.push('iv-radio-option--disabled');
    }
    if (this.isInvalid()) {
      classes.push('iv-radio-option--invalid');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  protected onNativeChange(): void {
    if (this.effectiveDisabled()) {
      return;
    }

    this.groupContext?.selectValue(this.value());
  }

  protected override handleClick(event: MouseEvent): void {
    if (!this.effectiveDisabled()) {
      this.click.emit(event);
    }
  }

  protected override handleBlur(event: FocusEvent): void {
    this.groupContext?.markTouched();
    super.handleBlur(event);
  }
}
