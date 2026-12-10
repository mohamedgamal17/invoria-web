# Table (`<iv-table>`)

- **Class:** `IvTableComponent<TRow = unknown>`
- **Selector:** `iv-table`
- **Import:** `import { IvTableComponent, type IvTableColumn } from '@invoria/ui';`
- **Source:** [`table.component.ts`](../../src/table/table.component.ts)

Pure, generic data table organism supporting declarative `columns` (with `#cell` overrides), custom `#header` / `#row` / `#footer` templates, client or server-side sorting, optional integrated `<iv-paginator>`, single/multiple row selection, loading shimmer rows, and custom `#empty` states.

---

## Examples

```html
<iv-table
  [rows]="orders()"
  [columns]="columns"
  [loading]="loading()"
  [paginator]="true"
  [lazy]="true"
  [first]="first()"
  [pageSize]="pageSize()"
  [totalRecords]="totalRecords()"
  (pageChange)="onPageChange($event)"
  (sortChange)="onSortChange($event)"
/>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent).

---

## Component API

### Data, Layout & State Inputs

| Name            | Type                                 | Default             | Description                                             |
| --------------- | ------------------------------------ | ------------------- | ------------------------------------------------------- |
| `rows`          | `readonly TRow[]`                    | `[]`                | Data rows rendered in the table body.                   |
| `columns`       | `readonly IvTableColumn<TRow>[]`     | `[]`                | Declarative column definitions.                         |
| `dataKey`       | `string`                             | `'id'`              | Property used as default track key.                     |
| `trackBy`       | `((index: number, row: TRow) => unknown) \| null` | `null` | Custom row tracking function.                           |
| `loading`       | `boolean`                            | `false`             | Renders loading shimmer rows (or `#loading` template).  |
| `loadingRows`   | `number`                             | `5`                 | Number of shimmer rows shown while loading.             |
| `density`       | `'compact' \| 'default' \| 'comfortable'` | `'default'`    | Cell padding scale.                                     |
| `striped`       | `boolean`                            | `false`             | Alternating row background tint.                        |
| `hoverable`     | `boolean`                            | `true`              | Row hover highlight.                                    |
| `bordered`      | `boolean`                            | `true`              | Outer table shell border.                               |
| `stickyHeader`  | `boolean`                            | `false`             | Keeps `<thead>` pinned during vertical scroll.          |
| `minWidth`      | `string`                             | `''`                | Minimum table width enabling horizontal scrolling.      |
| `emptyMessage`  | `string`                             | `'No records found'`| Default message shown when `rows` is empty.             |

### Pagination, Sorting & Selection

- **Pagination:** `paginator` (`false`), `lazy` (`true`), `first` (`0`), `pageSize` (`25`), `totalRecords` (`0`), `pageSizeOptions`, `pageChange` (`IvPaginatorPageEvent`).
- **Sorting:** `sortField` (`model`), `sortOrder` (`model`), `clientSort` (`false`), `sortChange` (`IvTableSortEvent`).
- **Selection:** `selectionMode` (`'none' | 'single' | 'multiple'`), `selectedRows` (`model`), `compareWith`, `clickableRows`, `rowClick` (`TRow`).
- **Templates:** `#caption`, `#header`, `#row`, `#cell`, `#footer`, `#loading`, `#empty`.
