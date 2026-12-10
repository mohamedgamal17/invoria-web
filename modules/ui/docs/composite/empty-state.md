# Empty State (`<app-empty-state>`)

- **Class:** `EmptyStateComponent`
- **Selector:** `app-empty-state`
- **Import:** `import { EmptyStateComponent } from '@invoria/ui';`
- **Source:** [`empty-state.component.ts`](../../src/ui/empty-state/empty-state.component.ts)

A centered zero-data placeholder inside `<iv-card>` displaying a Lucide icon (with legacy `'pi pi-*'` string support), heading, description, and an optional action slot (such as **Clear Filters** or **Create First Item**).

---

## Examples

```html
<app-empty-state
  [icon]="usersIcon"
  title="No customers found"
  description="Try adjusting your search query or add a new customer."
>
  <iv-button variant="primary" appearance="link" text="Clear Filters" (click)="clearFilters()" />
</app-empty-state>
```

---

## Component API

> Standalone `<iv-card>` composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name          | Type                       | Default | Description                                                            |
| ------------- | -------------------------- | ------- | ---------------------------------------------------------------------- |
| `title`       | `string` **(required)**    | —       | Primary empty-state headline.                                          |
| `description` | `string` **(required)**    | —       | Supporting guidance text.                                              |
| `icon`        | `IvIcon \| string \| null` | `Inbox` | Lucide icon (or legacy `'pi pi-*'` CSS string) rendered above `title`. |

### Content Projection Slots

| Slot                       | Description                                               |
| -------------------------- | --------------------------------------------------------- |
| Default (`<ng-content />`) | Optional action button(s) or links below the description. |
