# Name Filter Panel (`<app-name-filter-panel>`)

- **Class:** `NameFilterPanelComponent`
- **Selector:** `app-name-filter-panel`
- **Import:** `import { NameFilterPanelComponent, type NameListFilters } from '@invoria/ui';`
- **Source:** [`name-filter-panel.component.ts`](../../src/ui/name-filter-panel/name-filter-panel.component.ts)

A standard search filter card shared by list pages (customers, suppliers, products). Debounces typed input before emitting `filtersChange`, while delegating clearing back to the parent page so URL query ownership remains with the smart container.

---

## Examples

```html
<app-name-filter-panel
  [name]="nameFilter()"
  [loading]="isLoading()"
  label="Customer Name"
  inputId="customer-name-filter"
  (filtersChange)="onFiltersChange($event)"
  (clearFilters)="onClearFilters()"
/>
```

---

## Component API

> Standalone `<iv-label>`, `<iv-text-input>`, `<iv-button>`, and `<app-surface-card>` composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name      | Type      | Default         | Description                                               |
| --------- | --------- | --------------- | --------------------------------------------------------- |
| `name`    | `string`  | `''`            | Current filter value (synced from parent/URL state).      |
| `loading` | `boolean` | `false`         | Disables the search input and clear button while loading. |
| `label`   | `string`  | `'Name'`        | Field label above the search input.                       |
| `inputId` | `string`  | `'name-filter'` | `id` / `for` attribute linking label and input.           |

### Outputs

| Name            | Payload           | Description                                                 |
| --------------- | ----------------- | ----------------------------------------------------------- |
| `filtersChange` | `NameListFilters` | Emits `{ name: string }` after the internal debounce delay. |
| `clearFilters`  | `void`            | Emits when the user clicks **Clear filters**.               |

### Exported Types

`NameListFilters` (`{ name: string }`).
