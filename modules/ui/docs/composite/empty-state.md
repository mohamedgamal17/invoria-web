# Empty State (`<app-empty-state>`)

- **Class:** `EmptyStateComponent`
- **Selector:** `app-empty-state`
- **Import:** `import { EmptyStateComponent } from '@invoria/ui';`
- **Source:** [`empty-state.component.ts`](../../src/ui/empty-state/empty-state.component.ts)

A centered zero-data placeholder displaying a PrimeIcons icon, heading, description, and an optional action slot (such as **Clear Filters** or **Create First Item**).

---

## Examples

```html
<app-empty-state
  icon="pi pi-users"
  title="No customers found"
  description="Try adjusting your search query or add a new customer."
>
  <p-button label="Clear Filters" [link]="true" (onClick)="clearFilters()" />
</app-empty-state>
```

---

## Component API

> Standalone composite component (does not inherit from `IvBase*` directives).

### Inputs

| Name          | Type                    | Default         | Description                                         |
| ------------- | ----------------------- | --------------- | --------------------------------------------------- |
| `title`       | `string` **(required)** | —               | Primary empty-state headline.                       |
| `description` | `string` **(required)** | —               | Supporting guidance text.                           |
| `icon`        | `string`                | `'pi pi-inbox'` | PrimeIcons CSS class string rendered above `title`. |

### Content Projection Slots

| Slot                       | Description                                               |
| -------------------------- | --------------------------------------------------------- |
| Default (`<ng-content />`) | Optional action button(s) or links below the description. |
