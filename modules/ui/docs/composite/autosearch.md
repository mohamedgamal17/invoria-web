# Autosearch (`<app-autosearch>`)

- **Class:** `AutosearchComponent<T>`
- **Selector:** `app-autosearch`
- **Import:** `import { AutosearchComponent } from '@invoria/ui';`
- **Source:** [`autosearch.component.ts`](../../src/ui/autosearch/autosearch.component.ts)

A dumb entity typeahead search control wrapping PrimeNG `p-autocomplete` plus a clear/remove button. It implements `ControlValueAccessor` for Reactive Forms and delegates search requests to the smart parent page (which owns debounce, API calls, and caching).

---

## Examples

### Reactive Form Usage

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

### Two-Way Signal Binding

```html
<app-autosearch
  controlName="product"
  [(selected)]="selectedProduct"
  [suggestions]="productSuggestions()"
  placeholder="Pick a product"
  (search)="fetchProducts($event.query)"
/>
```

---

## Component API

> Standalone PrimeNG-backed composite component (does not inherit from `IvBase*` directives).

### Models (Two-Way Bindable)

| Name       | Type        | Default | Description                       |
| ---------- | ----------- | ------- | --------------------------------- |
| `selected` | `T \| null` | `null`  | Currently selected entity object. |

### Inputs

| Name              | Type                      | Default                                                               | Description                                                          |
| ----------------- | ------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `controlName`     | `string` **(required)**   | —                                                                     | Unique `name` attribute passed to `p-autocomplete`.                  |
| `suggestions`     | `T[]`                     | `[]`                                                                  | Suggestion items supplied by the parent component.                   |
| `placeholder`     | `string`                  | `''`                                                                  | Input placeholder text.                                              |
| `disabled`        | `boolean`                 | `false`                                                               | Disables the autocomplete and remove button (merged with CVA state). |
| `field`           | `string`                  | `'name'`                                                              | Property name displayed as option/input label.                       |
| `dataKey`         | `string`                  | `'id'`                                                                | Unique identity property used by PrimeNG autocomplete.               |
| `removeIcon`      | `string`                  | `'pi pi-times'`                                                       | PrimeIcons class for the clear button shown when selected.           |
| `removeSeverity`  | `'secondary' \| 'danger'` | `'secondary'`                                                         | PrimeNG severity of the clear button.                                |
| `inputStyleClass` | `string`                  | `'w-full rounded-lg border-border bg-surface transition-all text-sm'` | CSS classes applied to the inner input element.                      |

### Outputs

| Name     | Payload             | Description                                                 |
| -------- | ------------------- | ----------------------------------------------------------- |
| `search` | `{ query: string }` | Emits when the user types or opens the suggestion dropdown. |
| `select` | `T`                 | Emits the chosen entity when an option is selected.         |
| `clear`  | `void`              | Emits when the user clicks the remove/clear button.         |
