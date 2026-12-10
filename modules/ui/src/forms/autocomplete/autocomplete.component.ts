import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  DestroyRef,
  effect,
  ElementRef,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  TemplateRef,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { Check, LucideAngularModule, Search } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { IvBaseFormControl, type IvIcon } from '../../common';
import { IvListComponent, IvListItemComponent } from '../../list';
import {
  IvOverlayPanelComponent,
  type IvOverlayPanelOffset,
  type IvOverlayPanelPlacement,
} from '../../overlay';
import { IvTextInputComponent } from '../inputs';
import type {
  IvAutocompleteFilterMode,
  IvAutocompleteItemTemplateContext,
  IvAutocompleteSearchEvent,
  IvAutocompleteSelectedItemTemplateContext,
  IvAutocompleteSelectionChangeEvent,
} from './autocomplete.types';

let nextAutocompleteInstanceId = 0;

function defaultCompareValues<TValue>(left: TValue, right: TValue): boolean {
  return Object.is(left, right);
}

interface SelectedEntry<TItem, TValue> {
  readonly value: TValue;
  readonly item: TItem | null;
  readonly label: string;
}

/**
 * Searchable autocomplete / combobox molecule (`iv-autocomplete`).
 * Composes `iv-text-input`, `iv-overlay-panel`, `iv-list`, and `iv-button`.
 * Supports single and multiple (`multiple`) selection, `remote` (async search output)
 * and `local` (client-side filtering) modes, `ControlValueAccessor`, custom templates
 * (`#item`, `#selectedItem`, `#empty`), and keyboard navigation.
 */
@Component({
  selector: 'iv-autocomplete',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    LucideAngularModule,
    IvButtonComponent,
    IvListComponent,
    IvListItemComponent,
    IvOverlayPanelComponent,
    IvTextInputComponent,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IvAutocompleteComponent),
      multi: true,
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
export class IvAutocompleteComponent<TItem = unknown, TValue = TItem> extends IvBaseFormControl<
  TValue | readonly TValue[] | null
> {
  value = model<TValue | readonly TValue[] | null>(null);
  open = model<boolean>(false);

  override placeholder = input<string>('Search...');
  override clearable = input<boolean>(true);
  override icon = input<IvIcon | null>(Search);

  suggestions = input<readonly TItem[]>([]);
  multiple = input<boolean>(false);
  filterMode = input<IvAutocompleteFilterMode>('remote');
  optionLabel = input<string>('name');
  optionValue = input<string | null>(null);
  dataKey = input<string>('id');
  displayWith = input<((item: TItem) => string) | null>(null);
  compareWith = input<(left: TValue, right: TValue) => boolean>(defaultCompareValues);
  debounceMs = input<number>(250);
  minLength = input<number>(0);
  openOnFocus = input<boolean>(true);
  closeOnSelect = input<boolean | null>(null);
  clearQueryOnSelect = input<boolean | null>(null);
  emptyMessage = input<string>('No results found');
  loadingMessage = input<string>('Searching...');
  maxPanelHeight = input<string>('16.25rem');
  placement = input<IvOverlayPanelPlacement>('bottom-start');
  offset = input<IvOverlayPanelOffset>(6);
  matchAnchorWidth = input<boolean>(true);
  panelStyleClass = input<string>('');

  itemTemplate = input<TemplateRef<IvAutocompleteItemTemplateContext<TItem>> | null>(null);
  selectedItemTemplate = input<TemplateRef<
    IvAutocompleteSelectedItemTemplateContext<TItem, TValue>
  > | null>(null);
  emptyTemplate = input<TemplateRef<void> | null>(null);

  search = output<IvAutocompleteSearchEvent>();
  itemSelect = output<TItem>();
  itemRemove = output<TItem>();
  selectionChange = output<IvAutocompleteSelectionChangeEvent<TItem, TValue>>();

  private readonly projectedItemTemplate =
    contentChild<TemplateRef<IvAutocompleteItemTemplateContext<TItem>>>('item');
  private readonly projectedSelectedItemTemplate =
    contentChild<TemplateRef<IvAutocompleteSelectedItemTemplateContext<TItem, TValue>>>(
      'selectedItem',
    );
  private readonly projectedEmptyTemplate = contentChild<TemplateRef<void>>('empty');
  private readonly anchorRef = viewChild<ElementRef<HTMLElement>>('anchorRef');

  protected readonly checkIcon = Check;
  protected readonly listboxId = `iv-autocomplete-listbox-${++nextAutocompleteInstanceId}`;

  protected readonly queryText = signal<string>('');
  protected readonly highlightedIndex = signal<number>(-1);
  protected readonly panelOpen = computed(() => this.open());

  private readonly destroyRef = inject(DestroyRef);
  private readonly selectedItemRecords = signal<readonly TItem[]>([]);
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private suppressQueryReset = false;

  protected readonly clearSelectionBound = (): void => {
    this.clearSelection();
  };

  protected readonly effectiveItemTemplate = computed(
    () => this.itemTemplate() ?? this.projectedItemTemplate() ?? null,
  );

  protected readonly effectiveSelectedItemTemplate = computed(
    () => this.selectedItemTemplate() ?? this.projectedSelectedItemTemplate() ?? null,
  );

  protected readonly effectiveEmptyTemplate = computed(
    () => this.emptyTemplate() ?? this.projectedEmptyTemplate() ?? null,
  );

  protected readonly effectiveCloseOnSelect = computed(() => {
    const explicit = this.closeOnSelect();
    return explicit !== null ? explicit : !this.multiple();
  });

  protected readonly effectiveClearQueryOnSelect = computed(() => {
    const explicit = this.clearQueryOnSelect();
    return explicit !== null ? explicit : this.multiple();
  });

  protected readonly hasSelectedValue = computed(() => this.isFilled());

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

  protected readonly selectedEntries = computed<readonly SelectedEntry<TItem, TValue>[]>(() => {
    const values = this.selectedValuesList();
    if (values.length === 0) {
      return [];
    }

    const comparator = this.compareWith();
    const cachedRecords = this.selectedItemRecords();
    const currentSuggestions = this.suggestions();

    return values.map((selectedVal) => {
      const matchedRecord =
        cachedRecords.find((record) => comparator(this.extractOptionValue(record), selectedVal)) ??
        currentSuggestions.find((item) => comparator(this.extractOptionValue(item), selectedVal)) ??
        null;

      const label =
        matchedRecord !== null
          ? this.resolveItemLabel(matchedRecord)
          : typeof selectedVal === 'object' && selectedVal !== null
            ? this.resolveItemLabel(selectedVal as unknown as TItem)
            : String(selectedVal);

      return {
        value: selectedVal,
        item: matchedRecord,
        label,
      };
    });
  });

  protected readonly resolvedSelectedLabel = computed(() => {
    return this.selectedEntries()[0]?.label ?? '';
  });

  protected readonly filteredSuggestions = computed(() => {
    const allItems = this.suggestions();
    if (this.filterMode() !== 'local') {
      return allItems;
    }

    const normalizedQuery = this.queryText().trim().toLowerCase();
    if (!normalizedQuery) {
      return allItems;
    }

    if (
      !this.multiple() &&
      this.hasSelectedValue() &&
      normalizedQuery === this.resolvedSelectedLabel().trim().toLowerCase()
    ) {
      return allItems;
    }

    return allItems.filter((item) =>
      this.resolveItemLabel(item).toLowerCase().includes(normalizedQuery),
    );
  });

  constructor() {
    super();

    effect(() => {
      const currentValue = this.value();
      if (this.suppressQueryReset) {
        this.suppressQueryReset = false;
        return;
      }

      if (this.multiple()) {
        if (!Array.isArray(currentValue) || currentValue.length === 0) {
          this.selectedItemRecords.set([]);
        }
        return;
      }

      if (currentValue === null || currentValue === undefined) {
        this.selectedItemRecords.set([]);
        return;
      }

      const label = this.resolvedSelectedLabel();
      if (label && this.queryText() !== label) {
        this.queryText.set(label);
      }
    });

    this.destroyRef.onDestroy(() => {
      this.clearDebounceTimer();
    });
  }

  protected override isFilled(): boolean {
    const currentValue = this.value();
    if (this.multiple()) {
      return Array.isArray(currentValue) && currentValue.length > 0;
    }
    return currentValue !== null && currentValue !== undefined;
  }

  protected override emptyValue(): TValue | readonly TValue[] | null {
    return this.multiple() ? [] : null;
  }

  override writeValue(incomingValue: TValue | readonly TValue[] | null): void {
    if (this.multiple()) {
      const normalizedArray = Array.isArray(incomingValue) ? incomingValue : [];
      this.value.set(normalizedArray);
      if (normalizedArray.length === 0) {
        this.selectedItemRecords.set([]);
      }
      this.queryText.set('');
      return;
    }

    const normalized = incomingValue ?? null;
    this.value.set(normalized);
    if (normalized === null) {
      this.selectedItemRecords.set([]);
      this.queryText.set('');
      return;
    }
    this.queryText.set(this.resolvedSelectedLabel());
  }

  protected resolveItemLabel(item: TItem): string {
    const formatter = this.displayWith();
    if (formatter) {
      return formatter(item);
    }

    if (item === null || item === undefined) {
      return '';
    }

    if (typeof item === 'object') {
      const record = item as Record<string, unknown>;
      const labelKey = this.optionLabel();
      const rawLabel = record[labelKey];
      return rawLabel !== undefined && rawLabel !== null ? String(rawLabel) : '';
    }

    return String(item);
  }

  protected resolveTrackKey(index: number, item: TItem): unknown {
    if (item !== null && typeof item === 'object') {
      const keyName = this.dataKey();
      const keyValue = (item as Record<string, unknown>)[keyName];
      if (keyValue !== undefined && keyValue !== null) {
        return keyValue;
      }
    }
    return index;
  }

  protected isItemSelected(item: TItem): boolean {
    const comparator = this.compareWith();
    const itemValue = this.extractOptionValue(item);
    return this.selectedValuesList().some((selectedVal) => comparator(itemValue, selectedVal));
  }

  protected optionDomId(index: number): string {
    return `${this.listboxId}-option-${index}`;
  }

  protected onQueryInput(nextQuery: string): void {
    this.queryText.set(nextQuery);

    if (!this.multiple() && this.hasSelectedValue()) {
      this.suppressQueryReset = true;
      this.selectedItemRecords.set([]);
      this.emitValueChange(null);
      this.selectionChange.emit({ value: null, selectedItems: [] });
      this.cleared.emit();
    }

    if (nextQuery.trim().length < this.minLength()) {
      this.closePanel();
      return;
    }

    this.openPanel();
    this.highlightedIndex.set(0);

    if (this.filterMode() === 'remote') {
      this.scheduleRemoteSearch(nextQuery);
    }
  }

  protected onInputFocus(event: FocusEvent): void {
    this.handleFocus(event);
    if (
      !this.isDisabled() &&
      !this.readonly() &&
      this.queryText().trim().length >= this.minLength()
    ) {
      if (this.openOnFocus()) {
        this.openPanel();
      }
      if (this.filterMode() === 'remote' && this.suggestions().length === 0) {
        this.search.emit({ query: this.queryText().trim() });
      }
    }
  }

  protected onInputBlur(event: FocusEvent): void {
    this.handleBlur(event);
  }

  protected onInputKeydown(event: KeyboardEvent): void {
    this.handleKeydown(event);
    if (this.isDisabled() || this.readonly()) {
      return;
    }

    const items = this.filteredSuggestions();

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault();
        if (!this.panelOpen()) {
          this.openPanelAndTriggerSearch();
          this.highlightedIndex.set(items.length > 0 ? 0 : -1);
          return;
        }
        if (items.length > 0) {
          const nextIndex = (this.highlightedIndex() + 1) % items.length;
          this.highlightedIndex.set(nextIndex);
        }
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        if (!this.panelOpen()) {
          this.openPanelAndTriggerSearch();
          this.highlightedIndex.set(items.length > 0 ? items.length - 1 : -1);
          return;
        }
        if (items.length > 0) {
          const currentIndex = this.highlightedIndex();
          const nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
          this.highlightedIndex.set(nextIndex);
        }
        break;
      }
      case 'Home': {
        if (this.panelOpen() && items.length > 0) {
          event.preventDefault();
          this.highlightedIndex.set(0);
        }
        break;
      }
      case 'End': {
        if (this.panelOpen() && items.length > 0) {
          event.preventDefault();
          this.highlightedIndex.set(items.length - 1);
        }
        break;
      }
      case 'Enter': {
        if (this.panelOpen()) {
          const activeIndex = this.highlightedIndex();
          const activeItem = activeIndex >= 0 ? items[activeIndex] : undefined;
          if (activeItem !== undefined) {
            event.preventDefault();
            this.selectSuggestion(activeItem);
          }
        }
        break;
      }
      case 'Escape': {
        if (this.panelOpen()) {
          event.preventDefault();
          this.closePanel();
        }
        break;
      }
      case 'Tab': {
        this.closePanel();
        break;
      }
    }
  }

  protected selectSuggestion(item: TItem): void {
    const nextValue = this.extractOptionValue(item);
    const comparator = this.compareWith();

    if (this.multiple()) {
      const currentValues = this.selectedValuesList();
      const alreadySelected = currentValues.some((selectedVal) =>
        comparator(selectedVal, nextValue),
      );

      const nextValues = alreadySelected
        ? currentValues.filter((selectedVal) => !comparator(selectedVal, nextValue))
        : [...currentValues, nextValue];

      const nextRecords = alreadySelected
        ? this.selectedItemRecords().filter(
            (record) => !comparator(this.extractOptionValue(record), nextValue),
          )
        : [
            ...this.selectedItemRecords().filter(
              (record) => !comparator(this.extractOptionValue(record), nextValue),
            ),
            item,
          ];

      this.selectedItemRecords.set(nextRecords);
      this.emitValueChange(nextValues);

      if (alreadySelected) {
        this.itemRemove.emit(item);
      } else {
        this.itemSelect.emit(item);
      }
      this.selectionChange.emit({ value: nextValues, selectedItems: nextRecords });

      if (this.effectiveClearQueryOnSelect()) {
        this.clearDebounceTimer();
        this.queryText.set('');
      }
    } else {
      const nextRecords = [item];
      this.selectedItemRecords.set(nextRecords);
      this.queryText.set(this.effectiveClearQueryOnSelect() ? '' : this.resolveItemLabel(item));
      this.emitValueChange(nextValue);
      this.itemSelect.emit(item);
      this.selectionChange.emit({ value: nextValue, selectedItems: nextRecords });
    }

    if (this.effectiveCloseOnSelect()) {
      this.closePanel();
    }
  }

  protected removeSelectedEntry(
    entryValue: TValue,
    itemRecord: TItem | null,
    event?: MouseEvent,
  ): void {
    event?.stopPropagation();
    if (this.isDisabled() || this.readonly()) {
      return;
    }

    if (!this.multiple()) {
      this.clearSelection();
      return;
    }

    const comparator = this.compareWith();
    const nextValues = this.selectedValuesList().filter(
      (selectedVal) => !comparator(selectedVal, entryValue),
    );
    const nextRecords = this.selectedItemRecords().filter(
      (record) => !comparator(this.extractOptionValue(record), entryValue),
    );

    this.selectedItemRecords.set(nextRecords);
    this.emitValueChange(nextValues);

    const removedItem = itemRecord ?? (entryValue as unknown as TItem);
    this.itemRemove.emit(removedItem);
    this.selectionChange.emit({ value: nextValues, selectedItems: nextRecords });
  }

  protected createRemoveHandler(entry: SelectedEntry<TItem, TValue>): () => void {
    return () => this.removeSelectedEntry(entry.value, entry.item);
  }

  clearSelection(): void {
    this.clearDebounceTimer();
    const emptySelection = this.emptyValue();
    this.selectedItemRecords.set([]);
    this.queryText.set('');
    this.emitValueChange(emptySelection);
    this.selectionChange.emit({ value: emptySelection, selectedItems: [] });
    this.cleared.emit();
    this.closePanel();
  }

  protected onPanelClosed(): void {
    this.open.set(false);
    this.highlightedIndex.set(-1);
  }

  private extractOptionValue(item: TItem): TValue {
    const valueKey = this.optionValue();
    if (valueKey && item !== null && typeof item === 'object') {
      return (item as Record<string, unknown>)[valueKey] as TValue;
    }
    return item as unknown as TValue;
  }

  private openPanel(): void {
    if (!this.open()) {
      this.open.set(true);
    }
  }

  private closePanel(): void {
    if (this.open()) {
      this.open.set(false);
    }
    this.highlightedIndex.set(-1);
  }

  private openPanelAndTriggerSearch(): void {
    this.openPanel();
    if (this.filterMode() === 'remote') {
      this.search.emit({ query: this.queryText().trim() });
    }
  }

  private scheduleRemoteSearch(rawQuery: string): void {
    this.clearDebounceTimer();
    const delay = Math.max(0, this.debounceMs());
    const trimmed = rawQuery.trim();
    if (delay === 0) {
      this.search.emit({ query: trimmed });
      return;
    }
    this.debounceTimer = setTimeout(() => {
      this.debounceTimer = null;
      this.search.emit({ query: trimmed });
    }, delay);
  }

  private clearDebounceTimer(): void {
    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
  }
}
