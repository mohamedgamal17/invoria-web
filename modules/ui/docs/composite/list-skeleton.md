# List Skeleton (`<app-list-skeleton>`)

- **Class:** `ListSkeletonComponent`
- **Selector:** `app-list-skeleton`
- **Import:** `import { ListSkeletonComponent, DEFAULT_LIST_SKELETON_COLUMNS, type ListSkeletonColumn } from '@invoria/ui';`
- **Source:** [`list-skeleton.component.ts`](../../src/ui/list-skeleton/list-skeleton.component.ts)

A loading skeleton shared by paged list screens, supporting both stacked mobile cards (`variant="mobile"`) and desktop PrimeNG table rows (`variant="table"` inside `<ng-template pTemplate="loadingbody">`).

---

## Examples

### Mobile Cards & Desktop Table Rows

```html
<!-- Mobile cards -->
@if (isLoading()) {
<app-list-skeleton variant="mobile" [count]="pageSize()" [columns]="columns" />
}

<!-- Desktop PrimeNG p-table loadingbody -->
<ng-template pTemplate="loadingbody">
  <app-list-skeleton variant="table" [count]="pageSize()" [columns]="columns" />
</ng-template>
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

> Standalone PrimeNG-backed composite component (does not inherit from `IvBase*` directives).

### Inputs

| Name      | Type                   | Default                         | Description                                                            |
| --------- | ---------------------- | ------------------------------- | ---------------------------------------------------------------------- |
| `variant` | `ListSkeletonVariant`  | `'mobile'`                      | Layout mode: `'mobile'` (cards) or `'table'` (`<tr>`/`<td>` rows).     |
| `count`   | `number`               | `10`                            | Number of placeholder rows/cards to render.                            |
| `columns` | `ListSkeletonColumn[]` | `DEFAULT_LIST_SKELETON_COLUMNS` | Column skeleton descriptors (`width`, `align?`, `lines?`, `actions?`). |

### Exported Constants & Types

`DEFAULT_LIST_SKELETON_COLUMNS`, `ListSkeletonVariant`, `ListSkeletonColumn`.
