import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  forwardRef,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Check, ChevronDown, LucideAngularModule, Search, X } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { IvTextInputComponent } from '../../forms';
import { IvListComponent, IvListItemComponent } from '../../list';
import { IvOverlayPanelComponent } from '../../overlay';
import { type CompositeIconInput, resolveLucideIcon } from '../_shared/icon-resolver';

/**
 * Dumb entity search control built on `<iv-text-input>`, `<iv-overlay-panel>`,
 * `<iv-list>`, and `<iv-button>`. Supports both remote `(search)` delegation and
 * optional client-side row filtering (`localFilter`), as well as single or
 * multiple (`multiple`) selection.
 *
 * Implements `ControlValueAccessor` for reactive forms while keeping `selected`
 * and `selectedItems` two-way bindable.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release.
 */
@Component({
  selector: 'app-autosearch',
  standalone: true,
  imports: [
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
      useExisting: forwardRef(() => AutosearchComponent),
      multi: true,
    },
  ],
  styleUrl: '../_shared/composite-patterns.scss',
  templateUrl: './autosearch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutosearchComponent<T> implements ControlValueAccessor {
  /** Currently selected entity in single-select mode; two-way bindable. */
  selected = model<T | null>(null);

  /** Currently selected entities in multi-select mode; two-way bindable. */
  selectedItems = model<readonly T[]>([]);

  /** Suggestion list (or local row dataset when `localFilter` is true). */
  suggestions = input<T[]>([]);

  /** Unique form control name (the parent template form registers it). */
  controlName = input.required<string>();

  placeholder = input('');
  disabled = input(false);

  /** Enables selecting one or more items from the dropdown menu. */
  multiple = input(false);

  /** Enables client-side filtering of `suggestions` (e.g. for local row search). */
  localFilter = input(false);

  /** Optional list of property names searched when `localFilter` is enabled; defaults to `[field]`. */
  searchFields = input<readonly string[]>([]);

  /** Whether the dropdown closes after selecting an item; defaults to `!multiple()`. */
  closeOnSelect = input<boolean | null>(null);

  /** Entity display property used to render suggestion labels and the selected value. */
  field = input('name');
  dataKey = input('id');

  /** Remove button appearance: accepts Lucide `IvIcon` or legacy `'pi pi-*'` string. */
  removeIcon = input<CompositeIconInput>(X);
  removeSeverity = input<'secondary' | 'danger'>('secondary');

  inputStyleClass = input('');

  /** Fires with `{ query }` when the user types or opens the dropdown. */
  search = output<{ query: string }>();

  /** Fires with the selected entity when the user picks a suggestion. */
  select = output<T>();

  /** Fires with the updated array of selected entities in multi-select mode. */
  selectionChange = output<readonly T[]>();

  /** Fires with the removed entity when a chip or option is deselected in multi-select mode. */
  remove = output<T>();

  /** Fires when the user removes/clears the selected value(s). */
  clear = output<void>();

  protected readonly searchIcon = Search;
  protected readonly chevronIcon = ChevronDown;
  protected readonly checkIcon = Check;
  protected readonly chipRemoveIcon = X;

  private readonly anchorWrapper = viewChild<ElementRef<HTMLElement>>('anchorWrapper');

  protected readonly panelOpen = signal(false);
  protected readonly queryText = signal('');
  protected readonly highlightedIndex = signal(-1);

  private onChange: (value: T | readonly T[] | null) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly disabledFromCva = signal(false);

  readonly isControlDisabled = computed(() => this.disabled() || this.disabledFromCva());

  readonly hasSelection = computed(() =>
    this.multiple() ? this.selectedItems().length > 0 : this.selected() !== null,
  );

  protected readonly effectiveCloseOnSelect = computed(() => {
    const explicit = this.closeOnSelect();
    return explicit !== null ? explicit : !this.multiple();
  });

  protected readonly filteredSuggestions = computed<readonly T[]>(() => {
    const allItems = this.suggestions();
    if (!this.localFilter()) {
      return allItems;
    }

    const normalizedQuery = this.queryText().trim().toLowerCase();
    if (!normalizedQuery) {
      return allItems;
    }

    if (!this.multiple()) {
      const currentSelected = this.selected();
      if (
        currentSelected !== null &&
        this.resolveLabel(currentSelected).trim().toLowerCase() === normalizedQuery
      ) {
        return allItems;
      }
    }

    const configuredFields = this.searchFields();
    const targetFields = configuredFields.length > 0 ? configuredFields : [this.field()];

    return allItems.filter((item) => {
      if (item === null || item === undefined) {
        return false;
      }
      const record = item as Record<string, unknown>;
      return targetFields.some((fieldName) => {
        const rawValue = record[fieldName];
        return (
          rawValue !== undefined &&
          rawValue !== null &&
          String(rawValue).toLowerCase().includes(normalizedQuery)
        );
      });
    });
  });

  protected readonly anchorElement = computed(() => this.anchorWrapper()?.nativeElement ?? null);

  protected readonly resolvedRemoveIcon = computed(() => resolveLucideIcon(this.removeIcon(), X));

  protected readonly removeButtonStyleClass = computed(() =>
    this.removeSeverity() === 'danger' ? 'iv-danger-btn' : '',
  );

  constructor() {
    effect(() => {
      if (this.multiple()) {
        return;
      }
      const selectedItem = this.selected();
      this.queryText.set(selectedItem ? this.resolveLabel(selectedItem) : '');
    });
  }

  writeValue(value: T | readonly T[] | null): void {
    if (this.multiple()) {
      this.selectedItems.set(Array.isArray(value) ? [...value] : []);
      return;
    }
    this.selected.set((Array.isArray(value) ? (value[0] ?? null) : value) ?? null);
  }

  registerOnChange(onChange: (value: T | readonly T[] | null) => void): void {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: () => void): void {
    this.onTouched = onTouched;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabledFromCva.set(isDisabled);
  }

  onQueryChange(nextQuery: string): void {
    this.queryText.set(nextQuery);
    this.highlightedIndex.set(0);
    this.search.emit({ query: nextQuery });
    if (!this.isControlDisabled()) {
      this.panelOpen.set(true);
    }
  }

  onToggleDropdown(): void {
    if (this.isControlDisabled()) {
      return;
    }
    if (this.panelOpen()) {
      this.panelOpen.set(false);
      return;
    }
    this.openDropdownWithSearch();
  }

  onInputFocus(): void {
    if (this.isControlDisabled() || this.panelOpen()) {
      return;
    }
    this.openDropdownWithSearch();
  }

  onInputKeyDown(event: KeyboardEvent): void {
    if (this.isControlDisabled()) {
      return;
    }

    const items = this.filteredSuggestions();

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault();
        if (!this.panelOpen()) {
          this.openDropdownWithSearch();
        } else if (items.length > 0) {
          this.highlightedIndex.update((current) => (current + 1) % items.length);
        }
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        if (this.panelOpen() && items.length > 0) {
          this.highlightedIndex.update((current) =>
            current <= 0 ? items.length - 1 : current - 1,
          );
        }
        break;
      }
      case 'Enter': {
        if (this.panelOpen() && items.length > 0) {
          const activeIndex = this.highlightedIndex();
          const targetItem = items[activeIndex >= 0 ? activeIndex : 0];
          if (targetItem) {
            event.preventDefault();
            this.selectSuggestion(targetItem);
          }
        }
        break;
      }
      case 'Escape': {
        if (this.panelOpen()) {
          event.preventDefault();
          this.panelOpen.set(false);
          this.restoreSelectedText();
        }
        break;
      }
    }
  }

  selectSuggestion(item: T): void {
    if (this.multiple()) {
      const currentItems = this.selectedItems();
      const targetKey = this.resolveKey(item, -1);
      const alreadySelected = currentItems.some(
        (existing, index) => this.resolveKey(existing, index) === targetKey,
      );
      const nextItems = alreadySelected
        ? currentItems.filter((existing, index) => this.resolveKey(existing, index) !== targetKey)
        : [...currentItems, item];

      this.selectedItems.set(nextItems);
      this.queryText.set('');
      this.onChange(nextItems);
      this.onTouched();

      if (alreadySelected) {
        this.remove.emit(item);
      } else {
        this.select.emit(item);
      }
      this.selectionChange.emit(nextItems);

      if (this.effectiveCloseOnSelect()) {
        this.panelOpen.set(false);
        this.highlightedIndex.set(-1);
      }
      return;
    }

    this.selected.set(item);
    this.queryText.set(this.resolveLabel(item));
    if (this.effectiveCloseOnSelect()) {
      this.panelOpen.set(false);
      this.highlightedIndex.set(-1);
    }
    this.onChange(item);
    this.onTouched();
    this.select.emit(item);
  }

  removeSelectedItem(item: T, event?: MouseEvent): void {
    event?.stopPropagation();
    if (this.isControlDisabled()) {
      return;
    }
    const targetKey = this.resolveKey(item, -1);
    const nextItems = this.selectedItems().filter(
      (existing, index) => this.resolveKey(existing, index) !== targetKey,
    );
    this.selectedItems.set(nextItems);
    this.onChange(nextItems);
    this.onTouched();
    this.remove.emit(item);
    this.selectionChange.emit(nextItems);
  }

  onPanelClosed(): void {
    this.highlightedIndex.set(-1);
    this.restoreSelectedText();
    this.onTouched();
  }

  onClear(): void {
    this.selected.set(null);
    this.selectedItems.set([]);
    this.queryText.set('');
    this.panelOpen.set(false);
    this.onChange(this.multiple() ? [] : null);
    this.onTouched();
    if (this.multiple()) {
      this.selectionChange.emit([]);
    }
    this.clear.emit();
  }

  protected resolveLabel(item: T): string {
    if (item === null || item === undefined) {
      return '';
    }
    const record = item as Record<string, unknown>;
    const rawValue = record[this.field()];
    return rawValue !== undefined && rawValue !== null ? String(rawValue) : '';
  }

  protected resolveKey(item: T, fallbackIndex: number): unknown {
    if (item === null || item === undefined) {
      return fallbackIndex;
    }
    const record = item as Record<string, unknown>;
    return record[this.dataKey()] ?? fallbackIndex;
  }

  protected isItemSelected(item: T): boolean {
    const targetKey = this.resolveKey(item, -2);
    if (this.multiple()) {
      return this.selectedItems().some(
        (existing, index) => this.resolveKey(existing, index) === targetKey,
      );
    }
    const current = this.selected();
    if (!current) {
      return false;
    }
    return this.resolveKey(current, -1) === targetKey;
  }

  private openDropdownWithSearch(): void {
    const query = this.multiple() ? this.queryText() : this.selected() ? '' : this.queryText();
    this.search.emit({ query });
    this.highlightedIndex.set(this.filteredSuggestions().length > 0 ? 0 : -1);
    this.panelOpen.set(true);
  }

  private restoreSelectedText(): void {
    if (this.multiple()) {
      this.queryText.set('');
      return;
    }
    const selectedItem = this.selected();
    this.queryText.set(selectedItem ? this.resolveLabel(selectedItem) : '');
  }
}
