import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  forwardRef,
  input,
  model,
  viewChild,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { IvBaseInputDirective, type IvTextInputType } from '../base';
import { applyMask } from './text-input-mask.util';

/**
 * Custom Invoria text input primitive (`iv-text-input`).
 * Supports `text`, `email`, `phone` (mapped to `tel`), and `url` types,
 * optional `minLength`/`maxLength`/`mask`/`unmask` constraints, validation states,
 * loading spinner, Lucide icons (`start`/`end`), prefix/suffix, clearable, and `ControlValueAccessor`.
 */
@Component({
  selector: 'iv-text-input',
  standalone: true,
  imports: [LucideAngularModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IvTextInputComponent),
      multi: true,
    },
  ],
  templateUrl: './text-input.component.html',
  styleUrl: './text-input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTextInputComponent extends IvBaseInputDirective<string> {
  value = model<string>('');

  type = input<IvTextInputType>('text');
  minLength = input<number | null>(null);
  maxLength = input<number | null>(null);
  mask = input<string | null>(null);
  unmask = input<boolean>(false);

  private readonly inputRef = viewChild<ElementRef<HTMLInputElement>>('inputRef');

  protected readonly nativeType = computed(() => (this.type() === 'phone' ? 'tel' : this.type()));

  protected readonly displayValue = computed(() => {
    const maskPattern = this.mask();
    const currentValue = this.value();
    if (!maskPattern || !currentValue) {
      return currentValue;
    }
    return applyMask(currentValue, maskPattern).formatted;
  });

  override writeValue(incomingValue: string): void {
    const normalized = incomingValue ?? this.emptyValue();
    const maskPattern = this.mask();
    if (!maskPattern || !normalized) {
      this.value.set(normalized);
      return;
    }
    const { formatted, raw } = applyMask(normalized, maskPattern);
    this.value.set(this.unmask() ? raw : formatted);
  }

  protected override hasValue(): boolean {
    return this.displayValue().length > 0;
  }

  protected override emptyValue(): string {
    return '';
  }

  protected onContainerClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      return;
    }
    const targetElement = event.target as HTMLElement | null;
    if (targetElement?.closest('button')) {
      return;
    }
    const nativeInput = this.inputRef()?.nativeElement;
    if (nativeInput && targetElement !== nativeInput) {
      nativeInput.focus();
    }
  }

  protected onNativeInput(event: Event): void {
    this.handleNativeInput(event);
    const inputElement = event.target as HTMLInputElement;
    const maskPattern = this.mask();
    if (!maskPattern) {
      this.emitValueChange(inputElement.value);
      return;
    }

    const { formatted, raw } = applyMask(inputElement.value, maskPattern);
    inputElement.value = formatted;
    this.emitValueChange(this.unmask() ? raw : formatted);
  }
}
