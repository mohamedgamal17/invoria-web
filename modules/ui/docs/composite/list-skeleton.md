# List Skeleton (`<app-list-skeleton>`)

- **Class:** `ListSkeletonComponent`
- **Selector:** `app-list-skeleton`
- **Import:** `import { ListSkeletonComponent, DEFAULT_LIST_SKELETON_COLUMNS, type ListSkeletonColumn } from '@invoria/ui';`
- **Source:** [`list-skeleton.component.ts`](../../src/ui/list-skeleton/list-skeleton.component.ts)

A loading skeleton shared by paged list screens, supporting both stacked `<iv-card>` mobile cards (`variant="mobile"`) and desktop table rows (`variant="table"`).

---

## Examples

### Mobile Cards & Desktop Table Rows

```html
<!-- Mobile cards -->
@if (isLoading()) {
<app-list-skeleton variant="mobile" [count]="pageSize()" [columns]="columns" />
}

<!-- Desktop table loading rows -->
@if (isLoading()) {
<app-list-skeleton variant="table" [count]="pageSize()" [columns]="columns" />
}
```

```typescript
const columns: ListSkeletonColumn[] = [
  { width: '60%', lines: 2 },
  { width: '40%' },
  { width: '30%', align: 'right' },
  { width: '', align: 'right', actions: 2 },
];
```

---

## Component API

> Standalone `<iv-card>` + token-driven composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name      | Type                   | Default                         | Description                                                            |
| --------- | ---------------------- | ------------------------------- | ---------------------------------------------------------------------- |
| `variant` | `ListSkeletonVariant`  | `'mobile'`                      | Layout mode: `'mobile'` (cards) or `'table'` (`<tr>`/`<td>` rows).     |
| `count`   | `number`               | `10`                            | Number of placeholder rows/cards to render.                            |
| `columns` | `ListSkeletonColumn[]` | `DEFAULT_LIST_SKELETON_COLUMNS` | Column skeleton descriptors (`width`, `align?`, `lines?`, `actions?`). |

### Exported Constants & Types

`DEFAULT_LIST_SKELETON_COLUMNS`, `ListSkeletonVariant`, `ListSkeletonColumn`.
