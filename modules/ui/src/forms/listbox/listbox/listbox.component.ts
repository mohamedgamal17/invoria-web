import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { IvBaseComponent } from '../../../common';
import {
  IV_LISTBOX_CONTEXT,
  type IvListboxContext,
  type IvListboxOptionRef,
} from '../listbox-context';
import { IvOptionComponent } from '../option/option.component';

function defaultCompareValues<TValue>(left: TValue, right: TValue): boolean {
  return Object.is(left, right);
}

/**
 * Shared keyboard-navigable option container (`iv-listbox`).
 * Coordinates `<iv-option>` and `<iv-option-group>` children via `IV_LISTBOX_CONTEXT`.
 */
@Component({
  selector: 'iv-listbox',
  standalone: true,
  templateUrl: './listbox.component.html',
  styleUrl: './listbox.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: IV_LISTBOX_CONTEXT,
      useFactory: (component: IvListboxComponent): IvListboxContext => component.context,
      deps: [IvListboxComponent],
    },
  ],
})
export class IvListboxComponent<TValue = unknown> extends IvBaseComponent {
  value = model<TValue | readonly TValue[] | null>(null);
  multiple = input<boolean>(false);
  compareWith = input<(left: TValue, right: TValue) => boolean>(defaultCompareValues);

  optionSelect = output<IvListboxOptionRef<TValue>>();

  private readonly optionChildren = contentChildren(IvOptionComponent, { descendants: true });
  protected readonly activeOptionId = signal<string | null>(null);

  readonly context: IvListboxContext<TValue> = {
    multiple: this.multiple,
    activeOptionId: this.activeOptionId.asReadonly(),
    isSelected: (optionValue: TValue) => this.isValueSelected(optionValue),
    selectOption: (option: IvListboxOptionRef<TValue>) => this.selectOption(option),
    highlightOption: (optionId: string) => this.activeOptionId.set(optionId),
  };

  protected readonly listboxClasses = computed(() => {
    const extraClass = this.extraStyleClass();
    return extraClass ? `iv-listbox ${extraClass}` : 'iv-listbox';
  });

  isValueSelected(optionValue: TValue): boolean {
    const current = this.value();
    const compare = this.compareWith();
    if (this.multiple()) {
      return Array.isArray(current) && current.some((entry) => compare(entry as TValue, optionValue));
    }
    return current !== null && current !== undefined && !Array.isArray(current)
      ? compare(current as TValue, optionValue)
      : false;
  }

  selectOption(option: IvListboxOptionRef<TValue>): void {
    if (option.disabled) {
      return;
    }

    this.activeOptionId.set(option.id);
    const compare = this.compareWith();

    if (this.multiple()) {
      const current = Array.isArray(this.value()) ? (this.value() as readonly TValue[]) : [];
      const exists = current.some((entry) => compare(entry, option.value));
      const next = exists
        ? current.filter((entry) => !compare(entry, option.value))
        : [...current, option.value];
      this.value.set(next);
    } else {
      this.value.set(option.value);
    }

    this.optionSelect.emit(option);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const enabled = this.optionChildren().filter((option) => !option.disabled());
    if (enabled.length === 0) {
      return;
    }

    const currentIndex = enabled.findIndex((option) => option.resolvedId() === this.activeOptionId());

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIndex = currentIndex < enabled.length - 1 ? currentIndex + 1 : 0;
      this.activeOptionId.set(enabled[nextIndex].resolvedId());
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : enabled.length - 1;
      this.activeOptionId.set(enabled[prevIndex].resolvedId());
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.activeOptionId.set(enabled[0].resolvedId());
    } else if (event.key === 'End') {
      event.preventDefault();
      this.activeOptionId.set(enabled[enabled.length - 1].resolvedId());
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const activeOption = enabled[currentIndex >= 0 ? currentIndex : 0];
      if (activeOption) {
        this.selectOption(activeOption.optionRef);
      }
    }
  }
}
