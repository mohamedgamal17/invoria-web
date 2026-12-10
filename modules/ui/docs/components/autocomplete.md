# Autocomplete (`<iv-autocomplete>`)

- **Class:** `IvAutocompleteComponent<TItem = unknown, TValue = TItem>`
- **Selector:** `iv-autocomplete`
- **Import:** `import { IvAutocompleteComponent } from '@invoria/ui';`
- **Source:** [`autocomplete.component.ts`](../../src/forms/autocomplete/autocomplete.component.ts)

Searchable combobox / autocomplete molecule composing `<iv-text-input>`, `<iv-overlay-panel>`, `<iv-list>`, and `<iv-button>`. Supports single and multiple (`multiple`) selection, both `remote` (async search callback) and `local` (client-side filtering) modes, `ControlValueAccessor`, custom item/selected templates (`#item`, `#selectedItem`, `#empty`), and full keyboard navigation.

- **Single mode (`multiple="false"`):** Selecting an option displays a full-width selected box with a clear button (using `#selectedItem` if provided, or the resolved label).
- **Multiple mode (`multiple="true"`):** Keeps the search input active and renders selected items as removable chips below the input, compatible with both default chips and custom `#selectedItem` templates.

---

## Examples

```html
<!-- Single selection -->
<iv-autocomplete
  formControlName="customer"
  [suggestions]="customers()"
  filterMode="remote"
  optionLabel="name"
  placeholder="Search customer..."
  (search)="onSearchCustomers($event)"
  (itemSelect)="onSelectCustomer($event)"
/>

<!-- Multiple selection -->
<iv-autocomplete
  formControlName="customerIds"
  [multiple]="true"
  [suggestions]="customers()"
  filterMode="local"
  optionLabel="name"
  optionValue="id"
  placeholder="Add customers..."
/>
```

---

## Shared API Reference

Extends [`IvBaseFormControl<TValue | readonly TValue[] | null>`](../shared-api.md#3-ivbaseformcontroltvalue).

---

## Component API

### Models & Inputs

| Name                 | Type                                       | Default              | Description                                                           |
| -------------------- | ------------------------------------------ | -------------------- | --------------------------------------------------------------------- |
| `open`               | `boolean`                                  | `false`              | Controls dropdown panel visibility.                                   |
| `suggestions`        | `readonly TItem[]`                         | `[]`                 | Suggestion items displayed in the dropdown list.                      |
| `multiple`           | `boolean`                                  | `false`              | Enables multi-selection with removable chips.                         |
| `filterMode`         | `'remote' \| 'local'`                      | `'remote'`           | Delegates filtering via `(search)` or filters `suggestions` locally.  |
| `optionLabel`        | `string`                                   | `'name'`             | Property key read when displaying object suggestions.                 |
| `optionValue`        | `string \| null`                           | `null`               | Property key extracted as control value (`null` binds whole item).    |
| `dataKey`            | `string`                                   | `'id'`               | Property key used to track rendered suggestion rows.                  |
| `displayWith`        | `((item: TItem) => string) \| null`        | `null`               | Custom formatter for suggestion labels.                               |
| `compareWith`        | `(left: TValue, right: TValue) => boolean` | `Object.is`          | Equality comparator for matching selected values.                     |
| `debounceMs`         | `number`                                   | `250`                | Debounce delay for `(search)` in `remote` mode.                       |
| `minLength`          | `number`                                   | `0`                  | Minimum query length before opening/searching.                        |
| `openOnFocus`        | `boolean`                                  | `true`               | Opens the suggestion panel when the input receives focus.             |
| `closeOnSelect`      | `boolean \| null`                          | `null`               | Overrides panel close behavior on select (defaults to `!multiple()`). |
| `clearQueryOnSelect` | `boolean \| null`                          | `null`               | Overrides query reset behavior on select (defaults to `multiple()`).  |
| `emptyMessage`       | `string`                                   | `'No results found'` | Message displayed when `suggestions` is empty.                        |
| `loadingMessage`     | `string`                                   | `'Searching...'`     | Message displayed while `loading` is `true`.                          |
| `maxPanelHeight`     | `string`                                   | `'16.25rem'`         | Maximum scrollable height of the suggestion panel.                    |

### Outputs & Templates

- **Outputs:** `search` (`{ query: string }`), `itemSelect` (`TItem`), `itemRemove` (`TItem`), `selectionChange` (`{ value, selectedItems }`), plus inherited `cleared`.
- **Templates:** `#item` (`{ $implicit, index, selected, active }`), `#selectedItem` (`{ $implicit, item, label, index, clear, remove }`), `#empty`.

### Exported Types

`IvAutocompleteFilterMode`, `IvAutocompleteSearchEvent`, `IvAutocompleteSelectionChangeEvent`, `IvAutocompleteItemTemplateContext`, `IvAutocompleteSelectedItemTemplateContext`.
