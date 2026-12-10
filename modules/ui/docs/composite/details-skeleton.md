# Details Skeleton (`<app-details-skeleton>`)

- **Class:** `DetailsSkeletonComponent`
- **Selector:** `app-details-skeleton`
- **Import:** `import { DetailsSkeletonComponent } from '@invoria/ui';`
- **Source:** [`details-skeleton.component.ts`](../../src/ui/details-skeleton/details-skeleton.component.ts)

A 3-tile loading skeleton placeholder shared across entity details and edit pages while initial data is being fetched.

---

## Examples

```html
@if (isLoading()) {
<app-details-skeleton />
} @else {
<!-- Details cards -->
}
```

---

## Component API

> Standalone token-driven composite component using `<iv-card>` (deprecated; does not inherit from `IvBase*` directives).

`DetailsSkeletonComponent` takes **no inputs or outputs**.
