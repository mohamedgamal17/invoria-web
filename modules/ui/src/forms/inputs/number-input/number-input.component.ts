import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  linkedSignal,
  model,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { IvBaseInputDirective, type IvNumberInputMode } from '../base';

/**
 * Custom Invoria numeric input primitive (`iv-number-input`).
 * Supports `integer` and `decimal` modes, optional `min`/`max`/`step` constraints,
 * keyboard stepping (`ArrowUp`/`ArrowDown`), validation states, loading spinner,
 * Lucide icons (`start`/`end`), prefix/suffix, clearable, and `ControlValueAccessor`.
 */
@Component({
  selector: 'iv-number-input',
  standalone: true,
  imports: [LucideAngularModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IvNumberInputComponent),
      multi: true,
    },
  ],
  templateUrl: './number-input.component.html',
  styleUrl: './number-input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvNumberInputComponent extends IvBaseInputDirective<number | null> {
  value = model<number | null>(null);

  min = input<number | null>(null);
  max = input<number | null>(null);
  step = input<number | null>(null);
  mode = input<IvNumberInputMode>('decimal');

  protected readonly inputModeAttr = computed(() =>
    this.mode() === 'integer' ? 'numeric' : 'decimal',
  );

  protected readonly displayText = linkedSignal<number | null, string>({
    source: this.value,
    computation: (nextValue) => (nextValue === null ? '' : String(nextValue)),
  });

  protected override hasValue(): boolean {
    return this.value() !== null || this.displayText().length > 0;
  }

  protected override emptyValue(): number | null {
    return null;
  }

  protected onNativeInput(event: Event): void {
    this.handleNativeInput(event);
    const inputElement = event.target as HTMLInputElement;
    const sanitized = this.sanitizeNumericText(inputElement.value);

    if (inputElement.value !== sanitized) {
      inputElement.value = sanitized;
    }
    this.displayText.set(sanitized);

    if (sanitized === '') {
      this.emitValueChange(null);
      return;
    }

    if (sanitized === '-' || sanitized === '.' || sanitized === '-.') {
      return;
    }

    const parsed = this.mode() === 'integer' ? Number.parseInt(sanitized, 10) : Number(sanitized);
    if (Number.isFinite(parsed)) {
      this.emitValueChange(parsed);
    }
  }

  protected onNativeBlur(event: FocusEvent): void {
    this.handleNativeChange(event);
    const currentText = this.displayText();
    if (currentText === '' || currentText === '-' || currentText === '.' || currentText === '-.') {
      this.emitValueChange(null);
      this.displayText.set('');
      this.handleBlur(event);
      return;
    }

    const currentValue = this.value();
    if (currentValue !== null) {
      const normalized = this.normalizeValue(currentValue);
      if (normalized !== currentValue) {
        this.emitValueChange(normalized);
      }
      this.displayText.set(String(normalized));
    }

    this.handleBlur(event);
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') {
      return;
    }
    if (this.isDisabled() || this.readonly()) {
      return;
    }

    event.preventDefault();
    const stepValue = this.step() ?? 1;
    const baseValue = this.value() ?? 0;
    const delta = event.key === 'ArrowUp' ? stepValue : -stepValue;
    const stepped = this.roundPrecision(baseValue + delta, stepValue);
    const normalized = this.normalizeValue(stepped);

    this.emitValueChange(normalized);
    this.displayText.set(String(normalized));
  }

  private sanitizeNumericText(rawText: string): string {
    const allowNegative = this.min() === null || (this.min() as number) < 0;
    const allowDecimal = this.mode() === 'decimal';
    let result = '';
    let hasDecimal = false;

    for (let index = 0; index < rawText.length; index += 1) {
      const character = rawText[index];
      if (character >= '0' && character <= '9') {
        result += character;
      } else if (character === '-' && allowNegative && index === 0 && !result.includes('-')) {
        result += character;
      } else if (character === '.' && allowDecimal && !hasDecimal) {
        hasDecimal = true;
        result += character;
      }
    }

    return result;
  }

  private normalizeValue(rawNumber: number): number {
    let nextNumber = this.mode() === 'integer' ? Math.trunc(rawNumber) : rawNumber;
    const minLimit = this.min();
    const maxLimit = this.max();

    if (minLimit !== null && nextNumber < minLimit) {
      nextNumber = minLimit;
    }
    if (maxLimit !== null && nextNumber > maxLimit) {
      nextNumber = maxLimit;
    }

    return this.mode() === 'integer' ? Math.trunc(nextNumber) : nextNumber;
  }

  private roundPrecision(candidate: number, stepValue: number): number {
    if (this.mode() === 'integer') {
      return Math.trunc(candidate);
    }
    const stepText = String(stepValue);
    const decimalIndex = stepText.indexOf('.');
    if (decimalIndex === -1) {
      return candidate;
    }
    const decimals = stepText.length - decimalIndex - 1;
    return Number(candidate.toFixed(decimals));
  }
}
