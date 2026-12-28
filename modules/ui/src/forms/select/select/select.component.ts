import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  ElementRef,
  forwardRef,
  input,
  model,
  output,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ChevronDown, LucideAngularModule } from 'lucide-angular';
import { IvBaseFormControl } from '../../../common';
import {
  IV_LISTBOX_CONTEXT,
  IvOptionComponent,
  type IvListboxContext,
  type IvListboxOptionRef,
} from '../../listbox';
import {
  IvOverlayComponent,
  type IvOverlayAnchoredPlacement,
  type IvOverlayAnchorWidthMode,
  type IvOverlayCloseReason,
  type IvOverlayOffset,
} from '../../../overlay';
import { IvSelectDropdownIconComponent } from '../select-dropdown-icon';
import { IvSelectValueComponent } from '../select-value';
import type { IvSelectChangeEvent, IvSelectOption, IvSelectSize } from '../select.types';

let nextSelectInstanceId = 0;

function defaultCompareValues<TValue>(left: TValue, right: TValue): boolean {
  return Object.is(left, right);
}

/**
 * Composable Invoria select primitive (`iv-select`).
 * Compose options using `<iv-option>` / `<iv-option-group>`, and customize slots with
 * `<iv-select-prefix>`, `<iv-select-placeholder>`, `<iv-select-value>`, `<iv-select-empty>`,
 * and `<iv-select-dropdown-icon>`.
 */
@Component({
  selector: 'iv-select',
  standalone: true,
  imports: [LucideAngularModule, IvOverlayComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IvSelectComponent),
      multi: true,
    },
    {
      provide: IV_LISTBOX_CONTEXT,
      useFactory: (component: IvSelectComponent): IvListboxContext => component.listboxContext,
      deps: [IvSelectComponent],
    },
  ],
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'iv-select-host',
    '[attr.data-iv-filled]': 'hasValue() ? "true" : null',
  },
})
export class IvSelectComponent<TValue = unknown>
  extends IvBaseFormControl<TValue | readonly TValue[] | null>
  implements ControlValueAccessor
{
  value = model<TValue | readonly TValue[] | null>(null);
  open = model<boolean>(false);

  override size = input<IvSelectSize>('md');

  multiple = input<boolean>(false);
  maxPanelHeight = input<string>('16.25rem');
  placement = input<IvOverlayAnchoredPlacement>('bottom-start');
  offset = input<IvOverlayOffset>(6);
  matchAnchorWidth = input<boolean>(true);
  anchorWidthMode = input<IvOverlayAnchorWidthMode>('exact');
  closeOnSelect = input<boolean | null>(null);
  compareWith = input<(left: TValue, right: TValue) => boolean>(defaultCompareValues);
  panelStyleClass = input<string>('');

  selectionChange = output<IvSelectChangeEvent<TValue>>();
  opened = output<void>();
  closed = output<IvOverlayCloseReason>();

  protected readonly chevronIcon = ChevronDown;
  protected readonly listboxId = `iv-select-listbox-${++nextSelectInstanceId}`;

  private readonly triggerRef = viewChild<ElementRef<HTMLElement>>('triggerRef');
  private readonly listContainerRef = viewChild<ElementRef<HTMLElement>>('listContainerRef');
  private readonly overlayRef = viewChild<IvOverlayComponent>('overlayRef');

  private readonly customValueSlot = contentChild(IvSelectValueComponent);
  private readonly customDropdownIconSlot = contentChild(IvSelectDropdownIconComponent);
  private readonly projectedOptions = contentChildren(IvOptionComponent, { descendants: true });

  protected readonly activeOptionId = signal<string | null>(null);

  protected readonly anchorElement = computed(() => this.triggerRef()?.nativeElement ?? null);
  protected readonly hasCustomValue = computed(() => Boolean(this.customValueSlot()));
  protected readonly hasCustomDropdownIcon = computed(() => Boolean(this.customDropdownIconSlot()));
  protected readonly hasProjectedOptions = computed(() => this.projectedOptions().length > 0);

  readonly listboxContext: IvListboxContext<TValue> = {
    multiple: this.multiple,
    activeOptionId: this.activeOptionId.asReadonly(),
    isSelected: (optionValue: TValue) => this.isValueSelected(optionValue),
    selectOption: (option: IvListboxOptionRef<TValue>) => {
      if (option.disabled) {
        return;
      }
      this.onOptionSelect({
        value: option.value,
        label: option.label,
        disabled: option.disabled,
      });
    },
    highlightOption: (optionId: string) => this.activeOptionId.set(optionId),
  };

  protected readonly selectedValuesList = computed<readonly TValue[]>(() => {
    const currentValue = this.value();
    if (this.multiple()) {
      return Array.isArray(currentValue) ? currentValue : [];
    }
    if (currentValue === null || currentValue === undefined) {
      return [];
    }
    return [currentValue as TValue];
  });

  protected readonly selectedOptions = computed<readonly IvSelectOption<TValue>[]>(() => {
    const allOptions = this.projectedOptions().map((option) => ({
      value: option.value() as TValue,
      label: option.resolvedLabel,
      disabled: option.disabled(),
    }));
    const values = this.selectedValuesList();
    if (values.length === 0 || allOptions.length === 0) {
      return [];
    }

    const comparator = this.compareWith();
    const resolved: IvSelectOption<TValue>[] = [];
    for (const selectedValue of values) {
      const match = allOptions.find((candidate) => comparator(candidate.value, selectedValue));
      if (match) {
        resolved.push(match);
      }
    }
    return resolved;
  });

  protected readonly triggerClasses = computed(() => {
    const classes = ['iv-select', `iv-select--${this.size()}`];
    if (this.open()) {
      classes.push('iv-select--open');
    }
    if (this.valid() === true) {
      classes.push('iv-select--valid');
    } else if (this.valid() === false) {
      classes.push('iv-select--invalid');
    }
    if (this.readonly()) {
      classes.push('iv-select--readonly');
    }
    if (this.isDisabled()) {
      classes.push('iv-select--disabled');
    }
    if (this.loading()) {
      classes.push('iv-select--loading');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected readonly computedPanelClass = computed(() => {
    const classes = ['iv-select-panel', `iv-select-panel--${this.size()}`];
    const extra = this.panelStyleClass().trim();
    if (extra) {
      classes.push(extra);
    }
    return classes.join(' ');
  });

  protected readonly effectiveCloseOnSelect = computed(
    () => this.closeOnSelect() ?? !this.multiple(),
  );

  protected override isFilled(): boolean {
    return this.selectedValuesList().length > 0;
  }

  protected hasValue(): boolean {
    return this.isFilled();
  }

  protected override emptyValue(): TValue | readonly TValue[] | null {
    return this.multiple() ? [] : null;
  }

  protected isValueSelected(optionValue: TValue): boolean {
    const comparator = this.compareWith();
    return this.selectedValuesList().some((candidate) => comparator(candidate, optionValue));
  }

  protected onTriggerClick(): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    this.open.update((isOpen) => !isOpen);
  }

  protected onTriggerKeyDown(event: KeyboardEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!this.open()) {
        this.open.set(true);
        return;
      }
      const activeId = this.activeOptionId();
      const matched = this.projectedOptions().find(
        (option) => !option.disabled() && option.resolvedId() === activeId,
      );
      if (matched) {
        this.listboxContext.selectOption(matched.optionRef);
      }
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!this.open()) {
        this.open.set(true);
      }
      const enabled = this.projectedOptions().filter((option) => !option.disabled());
      if (enabled.length === 0) {
        return;
      }
      const currentIndex = enabled.findIndex(
        (option) => option.resolvedId() === this.activeOptionId(),
      );
      const nextIndex =
        event.key === 'ArrowDown'
          ? currentIndex < enabled.length - 1
            ? currentIndex + 1
            : 0
          : currentIndex > 0
            ? currentIndex - 1
            : enabled.length - 1;
      this.activeOptionId.set(enabled[nextIndex].resolvedId());
    } else if (event.key === 'Escape' && this.open()) {
      event.preventDefault();
      this.open.set(false);
    }
  }

  protected onOptionSelect(option: IvSelectOption<TValue>): void {
    if (this.isDisabled() || this.readonly() || option.disabled) {
      return;
    }

    const comparator = this.compareWith();
    if (this.multiple()) {
      const currentValues = this.selectedValuesList();
      const exists = currentValues.some((entry) => comparator(entry, option.value));
      const nextValues = exists
        ? currentValues.filter((entry) => !comparator(entry, option.value))
        : [...currentValues, option.value];
      this.emitValueChange(nextValues);
      this.selectionChange.emit({
        value: nextValues,
        selectedOptions: this.selectedOptions(),
      });
    } else {
      this.emitValueChange(option.value);
      this.selectionChange.emit({
        value: option.value,
        selectedOptions: [option],
      });
    }

    this.onTouchedCallback();
    if (this.effectiveCloseOnSelect()) {
      this.open.set(false);
    }
  }

  protected removeSelectedOption(option: IvSelectOption<TValue>, event: MouseEvent): void {
    event.stopPropagation();
    if (this.isDisabled() || this.readonly() || option.disabled) {
      return;
    }
    const comparator = this.compareWith();
    const nextValues = this.selectedValuesList().filter((entry) => !comparator(entry, option.value));
    this.emitValueChange(nextValues);
    this.selectionChange.emit({
      value: nextValues,
      selectedOptions: this.selectedOptions(),
    });
    this.onTouchedCallback();
  }

  protected onClearClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.isDisabled() || this.readonly() || this.loading()) {
      return;
    }
    const empty = this.emptyValue();
    this.emitValueChange(empty);
    this.selectionChange.emit({
      value: empty,
      selectedOptions: [],
    });
    this.onTouchedCallback();
    this.cleared.emit();
  }

  protected onPanelOpened(): void {
    this.opened.emit();
  }

  protected onPanelClosed(reason: IvOverlayCloseReason): void {
    this.activeOptionId.set(null);
    this.closed.emit(reason);
  }
}
