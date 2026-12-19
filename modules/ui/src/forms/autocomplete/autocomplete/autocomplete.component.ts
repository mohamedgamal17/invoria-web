import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  DestroyRef,
  ElementRef,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { IvButtonComponent } from '../../../button';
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
  type IvOverlayOffset,
} from '../../../overlay';
import { IvTextInputComponent } from '../../inputs';
import { IvAutocompleteSelectedComponent } from '../autocomplete-selected';
import type {
  IvAutocompleteSearchEvent,
  IvAutocompleteSelectionChangeEvent,
} from '../autocomplete.types';

let nextAutocompleteInstanceId = 0;

function defaultCompareValues<TValue>(left: TValue, right: TValue): boolean {
  return Object.is(left, right);
}

/**
 * Composable searchable autocomplete / combobox molecule (`iv-autocomplete`).
 * Compose options directly with `<iv-option>` / `<iv-option-group>`, input adornments
 * with `<iv-input-prefix>` / `<iv-input-suffix>`, and states with `<iv-autocomplete-selected>`,
 * `<iv-autocomplete-empty>`, and `<iv-autocomplete-loading>`.
 */
@Component({
  selector: 'iv-autocomplete',
  standalone: true,
  imports: [LucideAngularModule, IvButtonComponent, IvOverlayComponent, IvTextInputComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IvAutocompleteComponent),
      multi: true,
    },
    {
      provide: IV_LISTBOX_CONTEXT,
      useFactory: (component: IvAutocompleteComponent): IvListboxContext => component.listboxContext,
      deps: [IvAutocompleteComponent],
    },
  ],
  templateUrl: './autocomplete.component.html',
  styleUrl: './autocomplete.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'iv-autocomplete-host',
  },
})
export class IvAutocompleteComponent<TValue = unknown> extends IvBaseFormControl<
  TValue | readonly TValue[] | null
> {
  value = model<TValue | readonly TValue[] | null>(null);
  open = model<boolean>(false);

  override placeholder = input<string>('Search...');
  override clearable = input<boolean>(true);

  multiple = input<boolean>(false);
  compareWith = input<(left: TValue, right: TValue) => boolean>(defaultCompareValues);
  debounceMs = input<number>(250);
  minLength = input<number>(0);
  openOnFocus = input<boolean>(true);
  closeOnSelect = input<boolean | null>(null);
  clearQueryOnSelect = input<boolean | null>(null);
  maxPanelHeight = input<string>('16.25rem');
  placement = input<IvOverlayAnchoredPlacement>('bottom-start');
  offset = input<IvOverlayOffset>(6);
  matchAnchorWidth = input<boolean>(true);
  panelStyleClass = input<string>('');

  search = output<IvAutocompleteSearchEvent>();
  selectionChange = output<IvAutocompleteSelectionChangeEvent<TValue, TValue>>();

  private readonly anchorRef = viewChild<ElementRef<HTMLElement>>('anchorRef');
  private readonly customSelectedSlot = contentChild(IvAutocompleteSelectedComponent);
  private readonly projectedOptions = contentChildren(IvOptionComponent, { descendants: true });
  private readonly destroyRef = inject(DestroyRef);

  protected readonly listboxId = `iv-autocomplete-listbox-${++nextAutocompleteInstanceId}`;
  protected readonly queryText = signal<string>('');
  protected readonly activeOptionId = signal<string | null>(null);
  protected readonly panelOpen = computed(() => this.open());
  protected readonly hasCustomSelected = computed(() => Boolean(this.customSelectedSlot()));
  protected readonly hasProjectedOptions = computed(() => this.projectedOptions().length > 0);
  protected readonly hasSelectedValue = computed(() => this.isFilled());

  private debounceTimer: ReturnType<typeof setTimeout> | null = null;

  readonly listboxContext: IvListboxContext<TValue> = {
    multiple: this.multiple,
    activeOptionId: this.activeOptionId.asReadonly(),
    isSelected: (optionValue: TValue) => this.isValueSelected(optionValue),
    selectOption: (option: IvListboxOptionRef<TValue>) => {
      if (option.disabled) {
        return;
      }
      this.selectOptionValue(option.value, option.label);
    },
    highlightOption: (optionId: string) => this.activeOptionId.set(optionId),
  };

  protected readonly effectiveCloseOnSelect = computed(
    () => this.closeOnSelect() ?? !this.multiple(),
  );

  protected readonly effectiveClearQueryOnSelect = computed(
    () => this.clearQueryOnSelect() ?? this.multiple(),
  );

  protected readonly resolvedAriaLabel = computed(
    () => this.ariaLabel() || this.placeholder() || 'Autocomplete',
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

  protected readonly selectedEntries = computed(() => {
    const comparator = this.compareWith();
    const options = this.projectedOptions();
    return this.selectedValuesList().map((selectedValue) => {
      const matched = options.find((option) =>
        comparator(option.value() as TValue, selectedValue),
      );
      return {
        value: selectedValue,
        label: matched?.resolvedLabel || String(selectedValue),
      };
    });
  });

  protected readonly resolvedSelectedLabel = computed(
    () => this.selectedEntries()[0]?.label ?? '',
  );

  constructor() {
    super();
    this.destroyRef.onDestroy(() => {
      this.clearDebounceTimer();
    });
  }

  protected override isFilled(): boolean {
    return this.selectedValuesList().length > 0;
  }

  protected override emptyValue(): TValue | readonly TValue[] | null {
    return this.multiple() ? [] : null;
  }

  protected isValueSelected(candidate: TValue): boolean {
    const comparator = this.compareWith();
    return this.selectedValuesList().some((selected) => comparator(selected, candidate));
  }

  protected onQueryInput(nextQuery: string): void {
    this.queryText.set(nextQuery);
    this.open.set(true);
    this.scheduleSearch(nextQuery);
  }

  protected onInputFocus(event: FocusEvent): void {
    if (this.openOnFocus() && !this.isDisabled() && !this.readonly()) {
      this.open.set(true);
    }
    this.handleFocus(event);
  }

  protected onInputBlur(event: FocusEvent): void {
    this.handleBlur(event);
  }

  protected onInputKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.open()) {
      event.preventDefault();
      this.open.set(false);
    }
    this.handleKeydown(event);
  }

  protected onPanelClosed(): void {
    this.open.set(false);
    this.activeOptionId.set(null);
  }

  protected selectOptionValue(optionValue: TValue, optionLabel: string): void {
    const comparator = this.compareWith();
    if (this.multiple()) {
      const current = this.selectedValuesList();
      const exists = current.some((entry) => comparator(entry, optionValue));
      const nextValues = exists
        ? current.filter((entry) => !comparator(entry, optionValue))
        : [...current, optionValue];
      this.emitValueChange(nextValues);
      this.selectionChange.emit({
        value: nextValues,
        selectedItems: nextValues,
      });
    } else {
      this.emitValueChange(optionValue);
      this.queryText.set(optionLabel);
      this.selectionChange.emit({
        value: optionValue,
        selectedItems: [optionValue],
      });
    }

    if (this.effectiveClearQueryOnSelect()) {
      this.queryText.set('');
    }
    if (this.effectiveCloseOnSelect()) {
      this.open.set(false);
    }
    this.onTouchedCallback();
  }

  protected removeSelectedEntry(optionValue: TValue, event: MouseEvent): void {
    event.stopPropagation();
    const comparator = this.compareWith();
    const nextValues = this.selectedValuesList().filter((entry) => !comparator(entry, optionValue));
    this.emitValueChange(nextValues);
    this.selectionChange.emit({
      value: nextValues,
      selectedItems: nextValues,
    });
    this.onTouchedCallback();
  }

  protected clearSelection(): void {
    this.clearDebounceTimer();
    this.queryText.set('');
    const empty = this.emptyValue();
    this.emitValueChange(empty);
    this.selectionChange.emit({
      value: empty,
      selectedItems: [],
    });
    this.cleared.emit();
    this.onTouchedCallback();
  }

  private scheduleSearch(query: string): void {
    this.clearDebounceTimer();
    if (query.trim().length < this.minLength()) {
      return;
    }
    const delay = Math.max(0, this.debounceMs());
    this.debounceTimer = setTimeout(() => {
      this.debounceTimer = null;
      this.search.emit({ query });
    }, delay);
  }

  private clearDebounceTimer(): void {
    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
  }
}
