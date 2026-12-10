# Surface Card (`<app-surface-card>`)

- **Class:** `SurfaceCardComponent`
- **Selector:** `app-surface-card`
- **Import:** `import { SurfaceCardComponent } from '@invoria/ui';`
- **Source:** [`surface-card.component.ts`](../../src/ui/surface-card/surface-card.component.ts)

A lightweight surface container built on `<iv-card>` (`variant="outlined"` for `'neutral'`, `variant="elevated"` with primary border accent for `'accent'`) used to wrap filter panels, tables, and detail sections consistently across feature pages.

---

## Examples

```html
<app-surface-card tone="neutral">
  <h2 class="text-base font-semibold">Recent Activity</h2>
  <p class="text-sm text-muted-foreground">No updates in the last 24 hours.</p>
</app-surface-card>
```

---

## Component API

> Standalone composite component (does not inherit from `IvBase*` directives).

### Inputs

| Name   | Type                    | Default     | Description                                   |
| ------ | ----------------------- | ----------- | --------------------------------------------- |
| `tone` | `'neutral' \| 'accent'` | `'neutral'` | Visual tone intent for the surface container. |

### Content Projection Slots

| Slot                       | Description         |
| -------------------------- | ------------------- |
| Default (`<ng-content />`) | Inner card content. |
