# Autosearch (`<app-autosearch>`)

- **Class:** `AutosearchComponent<T>`
- **Selector:** `app-autosearch`
- **Import:** `import { AutosearchComponent } from '@invoria/ui';`
- **Source:** [`autosearch.component.ts`](../../src/ui/autosearch/autosearch.component.ts)

A dumb entity search control composing `<iv-text-input>`, `<iv-overlay-panel>`, `<iv-list>`, `<iv-list-item>`, and `<iv-button>`. It implements `ControlValueAccessor` for Reactive Forms, supports both remote `(search)` delegation and client-side row filtering (`localFilter` / `searchFields`), and supports single (default) or optional multi-select (`multiple`).

---

## Examples

### Reactive Form Usage (Single Select)

```html
<app-autosearch
  controlName="customerId"
  formControlName="customer"
  placeholder="Search customer..."
  [suggestions]="customerSuggestions()"
  field="name"
  dataKey="id"
  removeIcon="pi pi-user-minus"
  removeSeverity="danger"
  (search)="onCustomerSearch($event.query)"
  (select)="onCustomerSelected($event)"
  (clear)="onCustomerCleared()"
/>
```

### Multi-Select & Local Row Search

```html
<app-autosearch
  controlName="rowFilter"
  [(selectedItems)]="selectedRows"
  [suggestions]="rows()"
  [multiple]="true"
  [localFilter]="true"
  [searchFields]="['name', 'sku']"
  placeholder="Search rows by name or SKU..."
  (selectionChange)="onRowsSelected($event)"
/>
```

---

## Component API

> Standalone composite component built on `<iv-*>` primitives (deprecated; does not inherit from `IvBase*` directives).

### Models (Two-Way Bindable)

| Name            | Type           | Default | Description                                            |
| --------------- | -------------- | ------- | ------------------------------------------------------ |
| `selected`      | `T \| null`    | `null`  | Currently selected entity object (single-select mode). |
| `selectedItems` | `readonly T[]` | `[]`    | Currently selected entity objects (multi-select mode). |

### Inputs

| Name              | Type                       | Default       | Description                                                                       |
| ----------------- | -------------------------- | ------------- | --------------------------------------------------------------------------------- |
| `controlName`     | `string` **(required)**    | —             | Unique `name` attribute passed to `<iv-text-input>`.                              |
| `suggestions`     | `T[]`                      | `[]`          | Suggestion items (or local row dataset when `localFilter` is `true`).             |
| `placeholder`     | `string`                   | `''`          | Input placeholder text.                                                           |
| `disabled`        | `boolean`                  | `false`       | Disables the search input and remove button (merged with CVA state).              |
| `multiple`        | `boolean`                  | `false`       | Enables selecting one or more items from the dropdown menu with checkboxes/chips. |
| `localFilter`     | `boolean`                  | `false`       | Enables client-side case-insensitive filtering of `suggestions`.                  |
| `searchFields`    | `readonly string[]`        | `[]`          | Property names searched when `localFilter` is `true` (defaults to `[field]`).     |
| `closeOnSelect`   | `boolean \| null`          | `null`        | Overrides auto-close on selection; defaults to `!multiple()`.                     |
| `field`           | `string`                   | `'name'`      | Property name displayed as option/input label.                                    |
| `dataKey`         | `string`                   | `'id'`        | Unique identity property used to track suggestion items.                          |
| `removeIcon`      | `IvIcon \| string \| null` | `X` (Lucide)  | Lucide icon (or legacy `'pi pi-*'` string) for the clear button.                  |
| `removeSeverity`  | `'secondary' \| 'danger'`  | `'secondary'` | Visual severity of the clear button (`danger` applies danger tokens).             |
| `inputStyleClass` | `string`                   | `''`          | Extra CSS classes applied to the inner `<iv-text-input>`.                         |

### Outputs

| Name              | Payload             | Description                                                   |
| ----------------- | ------------------- | ------------------------------------------------------------- |
| `search`          | `{ query: string }` | Emits when the user types or opens the suggestion dropdown.   |
| `select`          | `T`                 | Emits the chosen entity when an option is selected.           |
| `selectionChange` | `readonly T[]`      | Emits the updated selected array in multi-select mode.        |
| `remove`          | `T`                 | Emits the removed entity when a chip or option is deselected. |
| `clear`           | `void`              | Emits when the user clicks the remove/clear button.           |
