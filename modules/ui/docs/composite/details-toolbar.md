# Details Toolbar (`<app-details-toolbar>`)

- **Class:** `DetailsToolbarComponent`
- **Selector:** `app-details-toolbar`
- **Import:** `import { DetailsToolbarComponent } from '@invoria/ui';`
- **Source:** [`details-toolbar.component.ts`](../../src/ui/details-toolbar/details-toolbar.component.ts)

Top navigation bar for entity detail pages. Renders either a full titled card (with back button, title, optional description, and projected action buttons) when `title` is provided, or a compact back-only button when `title` is omitted (for pages that already render `<app-page-header>`).

---

## Examples

### Titled Mode with Actions

```html
<app-details-toolbar
  title="Customer #C-102"
  description="Account overview and receivables"
  backLabel="Back to Customers"
  (back)="navigateBack()"
>
  <p-button label="Edit" icon="pi pi-pencil" (onClick)="editCustomer()" />
  <p-button label="Delete" icon="pi pi-trash" severity="danger" (onClick)="deleteCustomer()" />
</app-details-toolbar>
```

### Back-Only Mode

```html
<app-details-toolbar backLabel="Back to Orders" (back)="navigateBack()" />
```

---

## Component API

> Standalone `<iv-card>` + `<iv-button>` composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name          | Type     | Default  | Description                                                 |
| ------------- | -------- | -------- | ----------------------------------------------------------- |
| `title`       | `string` | `''`     | Optional heading; when empty, renders only the back button. |
| `description` | `string` | `''`     | Optional subtitle displayed under `title` in titled mode.   |
| `backLabel`   | `string` | `'Back'` | Label text for the back button.                             |

### Outputs

| Name   | Payload | Description                                 |
| ------ | ------- | ------------------------------------------- |
| `back` | `void`  | Emits when the user clicks the back button. |

### Content Projection Slots

| Slot                       | Description                                          |
| -------------------------- | ---------------------------------------------------- |
| Default (`<ng-content />`) | Action buttons rendered on the right in titled mode. |
