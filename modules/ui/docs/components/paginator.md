# Paginator (`<iv-paginator>`)

- **Class:** `IvPaginatorComponent`
- **Selector:** `iv-paginator`
- **Import:** `import { IvPaginatorComponent, type IvPaginatorPageEvent } from '@invoria/ui';`
- **Source:** [`paginator.component.ts`](../../src/paginator/paginator.component.ts)

Pagination bar composing `<iv-button>` and `<iv-select>`. Emits `IvPaginatorPageEvent` (`{ first, rows, page, pageCount, totalRecords }`) on page or rows-per-page changes.

---

## Examples

```html
<iv-paginator
  [first]="first()"
  [rows]="pageSize()"
  [totalRecords]="totalRecords()"
  [rowsPerPageOptions]="[25, 50, 100]"
  (pageChange)="onPageChange($event)"
/>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent).

---

## Component API

| Name                 | Type                | Default              | Description                                   |
| -------------------- | ------------------- | -------------------- | --------------------------------------------- |
| `first`              | `number`            | `0`                  | Zero-based index of the first record on page. |
| `rows`               | `number`            | `25`                 | Number of records displayed per page.         |
| `totalRecords`       | `number`            | `0`                  | Total number of matching records.             |
| `rowsPerPageOptions` | `readonly number[]` | `[25, 50, 100, 200]` | Available page size options.                  |
| `maxVisiblePages`    | `number`            | `5`                  | Maximum numeric page buttons visible at once. |
| `showRowsPerPage`    | `boolean`           | `true`               | Shows/hides the rows-per-page selector.       |
| `showSummary`        | `boolean`           | `true`               | Shows/hides the `"Showing X–Y of Z"` summary. |
| `disabled`           | `boolean`           | `false`              | Disables all pagination controls.             |

- **Outputs:** `pageChange` (`IvPaginatorPageEvent`).
- **Templates:** `#summary` (`{ first, last, totalRecords, page, pageCount }`).
- **Tokens:** `--iv-paginator-rows-select-width`, `--iv-paginator-rows-select-min-width`, `--iv-paginator-gap`, `--iv-paginator-summary-color`, `--iv-paginator-summary-font-size`.
