import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IvBaseInteractiveComponent, type IvSize } from '../../../common';
import {
  IV_SELECT_BUTTON_CONTEXT,
  type IvSelectButtonContext,
  type IvSelectButtonItemRef,
} from '../select-button-context';
import type { IvSelectButtonOrientation, IvSelectButtonVariant } from '../select-button.types';

/**
 * Composable select button primitive (`iv-select-button`).
 * Coordinates child `<iv-select-button-item>` elements for single- or multi-select
 * segmented controls, filter pill groups, and outlined button strips.
 * Supports Signal two-way `[(value)]` binding and Reactive Forms `ControlValueAccessor`.
 */
@Component({
  selector: 'iv-select-button',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IvSelectButtonComponent),
      multi: true,
    },
    {
      provide: IV_SELECT_BUTTON_CONTEXT,
      useFactory: (group: IvSelectButtonComponent): IvSelectButtonContext => ({
        value: group.value,
        multiple: group.multiple,
        disabled: group.isDisabled,
        size: group.size,
        variant: group.variant,
        fullWidth: group.fullWidth,
        wrap: group.wrap,
        isSelected: (itemValue: unknown) => group.isItemSelected(itemValue),
        isTabStop: (item: IvSelectButtonItemRef) => group.isItemTabStop(item),
        selectItem: (itemValue: unknown) => group.selectItem(itemValue),
        markTouched: () => group.markAsTouched(),
        registerItem: (item: IvSelectButtonItemRef) => group.registerItem(item),
        unregisterItem: (item: IvSelectButtonItemRef) => group.unregisterItem(item),
        handleItemKeydown: (event: KeyboardEvent, item: IvSelectButtonItemRef) =>
          group.handleItemKeydown(event, item),
      }),
      deps: [forwardRef(() => IvSelectButtonComponent)],
    },
  ],
  templateUrl: './select-button.component.html',
  styleUrls: ['./select-button.tokens.scss', './select-button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-select-button-host',
    '[attr.data-iv-variant]': 'variant()',
    '[attr.data-iv-orientation]': 'orientation()',
    '[attr.data-iv-wrap]': 'wrap() ? "true" : null',
    '[attr.data-iv-full-width]': 'fullWidth() ? "true" : null',
    '[attr.data-iv-disabled]': 'isDisabled() ? "true" : null',
  },
})
export class IvSelectButtonComponent<TValue = unknown>
  extends IvBaseInteractiveComponent
  implements ControlValueAccessor
{
  /** Two-way bindable selected value (single value, `null`, or array when `multiple` is `true`). */
  value = model<TValue | readonly TValue[] | null>(null);

  multiple = input<boolean>(false);
  allowEmpty = input<boolean>(true);
  variant = input<IvSelectButtonVariant>('segmented');
  size = input<IvSize>('sm');
  orientation = input<IvSelectButtonOrientation>('horizontal');
  wrap = input<boolean>(true);
  fullWidth = input<boolean>(false);

  private readonly registeredItems = signal<readonly IvSelectButtonItemRef[]>([]);

  protected readonly role = computed(() => (this.multiple() ? 'group' : 'radiogroup'));

  protected readonly containerClasses = computed(() => {
    const classes = [
      'iv-select-button',
      `iv-select-button--${this.variant()}`,
      `iv-select-button--${this.size()}`,
      `iv-select-button--${this.orientation()}`,
    ];

    if (this.wrap()) {
      classes.push('iv-select-button--wrap');
    }
    if (this.fullWidth()) {
      classes.push('iv-select-button--full-width');
    }
    if (this.isDisabled()) {
      classes.push('iv-select-button--disabled');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  private onChangeCallback: (nextValue: TValue | readonly TValue[] | null) => void = () => {};
  private onTouchedCallback: () => void = () => {};

  writeValue(incomingValue: TValue | readonly TValue[] | null): void {
    if (this.multiple()) {
      this.value.set(Array.isArray(incomingValue) ? incomingValue : []);
      return;
    }
    this.value.set(incomingValue ?? null);
  }

  registerOnChange(onChange: (nextValue: TValue | readonly TValue[] | null) => void): void {
    this.onChangeCallback = onChange;
  }

  registerOnTouched(onTouched: () => void): void {
    this.onTouchedCallback = onTouched;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabledFromCva.set(isDisabled);
  }

  isItemSelected(itemValue: unknown): boolean {
    const currentValue = this.value();
    if (this.multiple()) {
      if (!Array.isArray(currentValue)) {
        return false;
      }
      return currentValue.some((entry) => Object.is(entry, itemValue));
    }
    return Object.is(currentValue, itemValue);
  }

  selectItem(itemValue: unknown): void {
    if (this.isDisabled()) {
      return;
    }

    if (this.multiple()) {
      const currentList = Array.isArray(this.value()) ? [...(this.value() as TValue[])] : [];
      const existingIndex = currentList.findIndex((entry) => Object.is(entry, itemValue));
      if (existingIndex >= 0) {
        currentList.splice(existingIndex, 1);
      } else {
        currentList.push(itemValue as TValue);
      }
      this.commitValue(currentList);
      return;
    }

    if (Object.is(this.value(), itemValue)) {
      if (this.allowEmpty() && itemValue !== null) {
        this.commitValue(null);
      } else {
        this.onTouchedCallback();
      }
      return;
    }

    this.commitValue(itemValue as TValue);
  }

  markAsTouched(): void {
    this.onTouchedCallback();
  }

  registerItem(item: IvSelectButtonItemRef): void {
    this.registeredItems.update((items) => (items.includes(item) ? items : [...items, item]));
  }

  unregisterItem(item: IvSelectButtonItemRef): void {
    this.registeredItems.update((items) => items.filter((entry) => entry !== item));
  }

  isItemTabStop(item: IvSelectButtonItemRef): boolean {
    if (this.multiple()) {
      return !item.effectiveDisabled();
    }

    const enabledItems = this.registeredItems().filter((entry) => !entry.effectiveDisabled());
    if (enabledItems.length === 0) {
      return false;
    }
    const selectedItem = enabledItems.find((entry) => this.isItemSelected(entry.value()));
    return selectedItem ? selectedItem === item : enabledItems[0] === item;
  }

  handleItemKeydown(event: KeyboardEvent, currentItem: IvSelectButtonItemRef): void {
    if (this.isDisabled()) {
      return;
    }

    const enabledItems = this.registeredItems().filter((entry) => !entry.effectiveDisabled());
    const currentIndex = enabledItems.indexOf(currentItem);
    if (currentIndex < 0 || enabledItems.length === 0) {
      return;
    }

    let nextIndex = -1;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % enabledItems.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (currentIndex - 1 + enabledItems.length) % enabledItems.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = enabledItems.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const targetItem = enabledItems[nextIndex];
    targetItem.focusButton();
    if (!this.multiple()) {
      this.selectItem(targetItem.value());
    }
  }

  private commitValue(nextValue: TValue | readonly TValue[] | null): void {
    this.value.set(nextValue);
    this.onChangeCallback(nextValue);
    this.onTouchedCallback();
  }
}
