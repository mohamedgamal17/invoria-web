import { NgTemplateOutlet } from '@angular/common';
import {
  afterEveryRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  effect,
  ElementRef,
  forwardRef,
  input,
  model,
  output,
  signal,
  TemplateRef,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  LucideAngularModule,
  X,
} from 'lucide-angular';
import type { IvIcon } from '../../common/common.types';
import { IvListComponent, IvListItemComponent } from '../../list';
import {
  IvOverlayPanelComponent,
  type IvOverlayCloseReason,
  type IvOverlayPanelOffset,
  type IvOverlayPanelPlacement,
} from '../../overlay';
import { IV_INPUT_ICON_SIZES } from '../inputs/base/input.types';
import type {
  IvSelectChangeEvent,
  IvSelectDropdownIconTemplateContext,
  IvSelectOption,
  IvSelectOptionTemplateContext,
  IvSelectSelectedItemTemplateContext,
  IvSelectSize,
  IvSelectSummaryTemplateContext,
  IvSelectValueTemplateContext,
} from './select.types';

let nextSelectInstanceId = 0;

function defaultCompareValues<TValue>(left: TValue, right: TValue): boolean {
  return Object.is(left, right);
}

/**
 * Custom Invoria select primitive (`iv-select`).
 * Composes `iv-overlay-panel` and `iv-list` / `iv-list-item` to support
 * single and multiple (checkbox) selection, automatic overflow-to-count summary
 * in the trigger box, customizable templates, keyboard navigation, and `ControlValueAccessor`.
 */
@Component({
  selector: 'iv-select',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    LucideAngularModule,
    IvOverlayPanelComponent,
    IvListComponent,
    IvListItemComponent,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IvSelectComponent),
      multi: true,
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
export class IvSelectComponent<TValue = unknown> implements ControlValueAccessor {
  value = model<TValue | readonly TValue[] | null>(null);
  open = model<boolean>(false);

  options = input<readonly IvSelectOption<TValue>[]>([]);
  multiple = input<boolean>(false);
  size = input<IvSelectSize>('md');
  placeholder = input<string>('Select...');
  disabled = input<boolean>(false);
  readonly = input<boolean>(false);
  valid = input<boolean | null>(null);
  loading = input<boolean>(false);
  clearable = input<boolean>(false);
  icon = input<IvIcon | null>(null);
  dropdownIcon = input<IvIcon | null>(null);
  rotateDropdownIcon = input<boolean | null>(null);
  selectedItemsLabel = input<string>('{0} selected');
  emptyMessage = input<string>('No options available');
  maxPanelHeight = input<string>('16.25rem');
  placement = input<IvOverlayPanelPlacement>('bottom-start');
  offset = input<IvOverlayPanelOffset>(6);
  matchAnchorWidth = input<boolean>(true);
  closeOnSelect = input<boolean | null>(null);
  compareWith = input<(left: TValue, right: TValue) => boolean>(defaultCompareValues);
  inputId = input<string | null>(null);
  ariaLabel = input<string>('');
  styleClass = input<string>('');
  panelStyleClass = input<string>('');

  optionTemplate = input<TemplateRef<IvSelectOptionTemplateContext<TValue>> | null>(null);
  selectedItemTemplate = input<TemplateRef<IvSelectSelectedItemTemplateContext<TValue>> | null>(
    null,
  );
  selectedValueTemplate = input<TemplateRef<IvSelectValueTemplateContext<TValue>> | null>(null);
  selectedSummaryTemplate = input<TemplateRef<IvSelectSummaryTemplateContext<TValue>> | null>(null);
  emptyTemplate = input<TemplateRef<void> | null>(null);
  dropdownIconTemplate = input<TemplateRef<IvSelectDropdownIconTemplateContext> | null>(null);

  selectionChange = output<IvSelectChangeEvent<TValue>>();
  cleared = output<void>();
  opened = output<void>();
  closed = output<IvOverlayCloseReason>();
  focused = output<FocusEvent>();
  blurred = output<FocusEvent>();

  protected readonly chevronIcon = ChevronDown;
  protected readonly checkIcon = Check;
  protected readonly clearIcon = X;
  protected readonly loaderIcon = LoaderCircle;
  protected readonly validIcon = CircleCheck;
  protected readonly invalidIcon = CircleAlert;

  protected readonly listboxId = `iv-select-listbox-${++nextSelectInstanceId}`;

  private readonly triggerRef = viewChild<ElementRef<HTMLElement>>('triggerRef');
  private readonly valuesContainerRef = viewChild<ElementRef<HTMLElement>>('valuesContainerRef');
  private readonly listContainerRef = viewChild<ElementRef<HTMLElement>>('listContainerRef');
  private readonly overlayPanelRef = viewChild<IvOverlayPanelComponent>('overlayPanelRef');

  private readonly projectedOptionTemplate =
    contentChild<TemplateRef<IvSelectOptionTemplateContext<TValue>>>('option');
  private readonly projectedSelectedItemTemplate =
    contentChild<TemplateRef<IvSelectSelectedItemTemplateContext<TValue>>>('selectedItem');
  private readonly projectedSelectedValueTemplate =
    contentChild<TemplateRef<IvSelectValueTemplateContext<TValue>>>('selectedValue');
  private readonly projectedSelectedSummaryTemplate =
    contentChild<TemplateRef<IvSelectSummaryTemplateContext<TValue>>>('selectedSummary');
  private readonly projectedEmptyTemplate = contentChild<TemplateRef<void>>('empty');
  private readonly projectedDropdownIconTemplate =
    contentChild<TemplateRef<IvSelectDropdownIconTemplateContext>>('dropdownIcon');

  private readonly disabledFromCva = signal(false);
  protected readonly highlightedIndex = signal(-1);
  protected readonly showCountSummary = signal(false);
  private readonly containerWidth = signal(0);

  private overflowedAtWidth = 0;
  private overflowedAtCount = 0;
  private onChangeCallback: (nextValue: TValue | readonly TValue[] | null) => void = () => {};
  private onTouchedCallback: () => void = () => {};

  readonly isDisabled = computed(() => this.disabled() || this.disabledFromCva());

  protected readonly anchorElement = computed(() => this.triggerRef()?.nativeElement ?? null);

  protected readonly iconSize = computed(() => IV_INPUT_ICON_SIZES[this.size()]);

  protected readonly effectiveOptionTemplate = computed(
    () => this.optionTemplate() ?? this.projectedOptionTemplate() ?? null,
  );

  protected readonly effectiveSelectedItemTemplate = computed(
    () => this.selectedItemTemplate() ?? this.projectedSelectedItemTemplate() ?? null,
  );

  protected readonly effectiveSelectedValueTemplate = computed(
    () => this.selectedValueTemplate() ?? this.projectedSelectedValueTemplate() ?? null,
  );

  protected readonly effectiveSelectedSummaryTemplate = computed(
    () => this.selectedSummaryTemplate() ?? this.projectedSelectedSummaryTemplate() ?? null,
  );

  protected readonly effectiveEmptyTemplate = computed(
    () => this.emptyTemplate() ?? this.projectedEmptyTemplate() ?? null,
  );

  protected readonly effectiveDropdownIcon = computed(
    () => this.dropdownIcon() ?? this.chevronIcon,
  );

  protected readonly effectiveDropdownIconTemplate = computed(
    () => this.dropdownIconTemplate() ?? this.projectedDropdownIconTemplate() ?? null,
  );

  protected readonly shouldRotateDropdownIcon = computed(
    () =>
      this.rotateDropdownIcon() ?? (!this.dropdownIcon() && !this.effectiveDropdownIconTemplate()),
  );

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

  private readonly selectedValueSet = computed<Set<TValue> | null>(() => {
    if (this.compareWith() !== defaultCompareValues) {
      return null;
    }
    return new Set(this.selectedValuesList());
  });

  protected readonly selectedOptions = computed<readonly IvSelectOption<TValue>[]>(() => {
    const allOptions = this.options();
    const values = this.selectedValuesList();
    if (values.length === 0 || allOptions.length === 0) {
      return [];
    }

    const comparator = this.compareWith();
    const resolved: IvSelectOption<TValue>[] = [];
    for (const selectedVal of values) {
      const matched = allOptions.find((option) => comparator(option.value, selectedVal));
      if (matched) {
        resolved.push(matched);
      }
    }
    return resolved;
  });

  readonly hasValue = computed(() => this.selectedValuesList().length > 0);

  protected readonly showClearButton = computed(
    () =>
      this.clearable() &&
      !this.isDisabled() &&
      !this.readonly() &&
      !this.loading() &&
      this.hasValue(),
  );

  protected readonly summaryText = computed(() =>
    this.selectedItemsLabel().replace('{0}', String(this.selectedOptions().length)),
  );

  protected readonly effectiveCloseOnSelect = computed(() => {
    const explicit = this.closeOnSelect();
    return explicit !== null ? explicit : !this.multiple();
  });

  protected readonly triggerClasses = computed(() => {
    const classes = ['iv-select', `iv-select--${this.size()}`];

    if (this.open()) {
      classes.push('iv-select--open');
    }
    if (this.multiple()) {
      classes.push('iv-select--multiple');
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

    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  protected readonly computedPanelClass = computed(() => {
    const classes = ['iv-select-panel'];
    const extraClass = this.panelStyleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  constructor() {
    effect((onCleanup) => {
      const container = this.valuesContainerRef()?.nativeElement;
      if (!container || typeof ResizeObserver === 'undefined') {
        return;
      }

      const observer = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }
        const nextWidth = Math.round(entry.contentRect.width);
        if (nextWidth !== this.containerWidth()) {
          this.containerWidth.set(nextWidth);
        }
      });

      observer.observe(container);
      onCleanup(() => observer.disconnect());
    });

    effect(() => {
      const isMultiple = this.multiple();
      const selectedCount = this.selectedOptions().length;
      const width = this.containerWidth();

      if (!isMultiple || selectedCount === 0) {
        this.overflowedAtWidth = 0;
        this.overflowedAtCount = 0;
        if (this.showCountSummary()) {
          this.showCountSummary.set(false);
        }
        return;
      }

      if (
        this.showCountSummary() &&
        (width > this.overflowedAtWidth || selectedCount < this.overflowedAtCount)
      ) {
        this.showCountSummary.set(false);
      }
    });

    afterEveryRender(() => {
      this.measureOverflow();
    });
  }

  writeValue(incomingValue: TValue | readonly TValue[] | null): void {
    if (this.multiple()) {
      this.value.set(Array.isArray(incomingValue) ? [...incomingValue] : []);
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

  show(): void {
    if (this.isDisabled() || this.readonly() || this.loading()) {
      return;
    }
    this.initializeHighlight();
    this.open.set(true);
  }

  hide(): void {
    this.open.set(false);
  }

  toggle(): void {
    if (this.open()) {
      this.hide();
    } else {
      this.show();
    }
  }

  protected isSelected(option: IvSelectOption<TValue>): boolean {
    const fastSet = this.selectedValueSet();
    if (fastSet) {
      return fastSet.has(option.value);
    }
    const comparator = this.compareWith();
    return this.selectedValuesList().some((selectedVal) => comparator(selectedVal, option.value));
  }

  protected onTriggerClick(): void {
    if (this.isDisabled() || this.readonly() || this.loading()) {
      return;
    }
    this.toggle();
  }

  protected onTriggerKeyDown(event: KeyboardEvent): void {
    if (this.isDisabled() || this.readonly() || this.loading()) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault();
        if (!this.open()) {
          this.show();
        } else {
          this.moveHighlight(1);
        }
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        if (!this.open()) {
          this.show();
        } else {
          this.moveHighlight(-1);
        }
        break;
      }
      case 'Home': {
        if (this.open()) {
          event.preventDefault();
          this.highlightEdge('first');
        }
        break;
      }
      case 'End': {
        if (this.open()) {
          event.preventDefault();
          this.highlightEdge('last');
        }
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        if (!this.open()) {
          this.show();
        } else {
          const activeIndex = this.highlightedIndex();
          const option = this.options()[activeIndex];
          if (option && !option.disabled) {
            this.selectOption(option, activeIndex);
          }
        }
        break;
      }
      case 'Escape': {
        if (this.open()) {
          event.preventDefault();
          event.stopPropagation();
          this.hide();
        }
        break;
      }
      case 'Tab': {
        if (this.open()) {
          this.hide();
        }
        break;
      }
    }
  }

  protected onOptionClick(option: IvSelectOption<TValue>, index: number): void {
    if (option.disabled) {
      return;
    }
    this.selectOption(option, index);
  }

  protected removeSelectedOption(option: IvSelectOption<TValue>, event?: MouseEvent): void {
    event?.stopPropagation();
    if (this.isDisabled() || this.readonly() || this.loading() || option.disabled) {
      return;
    }
    const comparator = this.compareWith();
    const nextValues = this.selectedValuesList().filter(
      (selectedVal) => !comparator(selectedVal, option.value),
    );
    this.commitValue(nextValues);
  }

  protected onClearClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.isDisabled() || this.readonly() || this.loading()) {
      return;
    }
    const emptyVal = this.multiple() ? [] : null;
    this.commitValue(emptyVal);
    this.cleared.emit();
  }

  protected onPanelOpened(): void {
    this.opened.emit();
  }

  protected onPanelClosed(reason: IvOverlayCloseReason): void {
    this.highlightedIndex.set(-1);
    this.onTouchedCallback();
    this.closed.emit(reason);
  }

  protected handleFocus(event: FocusEvent): void {
    this.focused.emit(event);
  }

  protected handleBlur(event: FocusEvent): void {
    if (!this.open()) {
      this.onTouchedCallback();
    }
    this.blurred.emit(event);
  }

  private selectOption(option: IvSelectOption<TValue>, index: number): void {
    this.highlightedIndex.set(index);
    const comparator = this.compareWith();

    if (this.multiple()) {
      const currentValues = this.selectedValuesList();
      const exists = currentValues.some((selectedVal) => comparator(selectedVal, option.value));
      const nextValues = exists
        ? currentValues.filter((selectedVal) => !comparator(selectedVal, option.value))
        : [...currentValues, option.value];
      this.commitValue(nextValues);
    } else {
      this.commitValue(option.value);
    }

    if (this.effectiveCloseOnSelect()) {
      this.hide();
      this.triggerRef()?.nativeElement.focus({ preventScroll: true });
    }
  }

  private commitValue(nextValue: TValue | readonly TValue[] | null): void {
    this.value.set(nextValue);
    this.onChangeCallback(nextValue);
    this.onTouchedCallback();
    this.selectionChange.emit({
      value: nextValue,
      selectedOptions: this.selectedOptions(),
    });
  }

  private measureOverflow(): void {
    if (!this.multiple() || this.showCountSummary() || this.selectedOptions().length === 0) {
      return;
    }
    const container = this.valuesContainerRef()?.nativeElement;
    if (!container || container.clientWidth <= 0) {
      return;
    }
    if (container.scrollWidth > container.clientWidth + 1) {
      this.overflowedAtWidth = container.clientWidth;
      this.overflowedAtCount = this.selectedOptions().length;
      this.showCountSummary.set(true);
    }
  }

  private initializeHighlight(): void {
    const allOptions = this.options();
    if (allOptions.length === 0) {
      this.highlightedIndex.set(-1);
      return;
    }

    const selectedIdx = allOptions.findIndex(
      (option) => !option.disabled && this.isSelected(option),
    );
    if (selectedIdx >= 0) {
      this.highlightedIndex.set(selectedIdx);
      return;
    }

    const firstEnabled = allOptions.findIndex((option) => !option.disabled);
    this.highlightedIndex.set(firstEnabled);
  }

  private moveHighlight(step: 1 | -1): void {
    const allOptions = this.options();
    if (allOptions.length === 0) {
      return;
    }
    const total = allOptions.length;
    let candidate = this.highlightedIndex();

    for (let attempt = 0; attempt < total; attempt++) {
      candidate = (candidate + step + total) % total;
      if (!allOptions[candidate]?.disabled) {
        this.highlightedIndex.set(candidate);
        this.scrollHighlightedIntoView(candidate);
        return;
      }
    }
  }

  private highlightEdge(edge: 'first' | 'last'): void {
    const allOptions = this.options();
    if (allOptions.length === 0) {
      return;
    }
    const indices =
      edge === 'first'
        ? allOptions.map((_, index) => index)
        : allOptions.map((_, index) => allOptions.length - 1 - index);

    for (const index of indices) {
      if (!allOptions[index]?.disabled) {
        this.highlightedIndex.set(index);
        this.scrollHighlightedIntoView(index);
        return;
      }
    }
  }

  private scrollHighlightedIntoView(index: number): void {
    const listElement = this.listContainerRef()?.nativeElement;
    if (!listElement) {
      return;
    }
    const itemElements = listElement.querySelectorAll<HTMLElement>('[data-iv-select-option]');
    const targetItem = itemElements[index];
    if (targetItem && typeof targetItem.scrollIntoView === 'function') {
      targetItem.scrollIntoView({ block: 'nearest' });
    }
  }
}
