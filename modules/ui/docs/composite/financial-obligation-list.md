# Financial Obligation List (`<app-financial-obligation-list>`)

- **Class:** `FinancialObligationListComponent`
- **Selector:** `app-financial-obligation-list`
- **Import:** `import { FinancialObligationListComponent } from '@invoria/ui';`
- **Source:** [`financial-obligation-list.component.ts`](../../src/ui/financial-obligation-list/financial-obligation-list.component.ts)

A responsive paged list shared by **Payables** and **Receivables**. Renders `<iv-card>` mobile cards (`< md`) and a semantic token-driven data table (`>= md`) with status pills, `<iv-button>` actions, `<iv-select>` page-size selector, skeletons, and empty states.

---

## Examples

```html
<app-financial-obligation-list
  [obligations]="payables()"
  [totalRecords]="totalCount()"
  [first]="firstRow()"
  [pageSize]="pageSize()"
  [isListLoading]="isLoading()"
  entityPlural="payables"
  partyLabel="Supplier"
  sourceLabel="Purchase"
  sourceDisplayKey="purchaseNumber"
  (viewObligation)="openPayable($event)"
  (pageChange)="onPageChange($event)"
  (clearFilters)="onClearFilters()"
/>
```

---

## Component API

> Standalone PrimeNG-backed composite component (does not inherit from `IvBase*` directives).

### Inputs

| Name               | Type                                          | Default                     | Description                                                   |
| ------------------ | --------------------------------------------- | --------------------------- | ------------------------------------------------------------- |
| `obligations`      | `FinancialObligation[]` **(required)**        | —                           | Current page of obligation records.                           |
| `totalRecords`     | `number` **(required)**                       | —                           | Total matching records for pagination.                        |
| `first`            | `number` **(required)**                       | —                           | Zero-based index of the first record on the current page.     |
| `pageSize`         | `number` **(required)**                       | —                           | Number of rows per page.                                      |
| `isListLoading`    | `boolean` **(required)**                      | —                           | Displays mobile/table skeleton placeholders when `true`.      |
| `entityPlural`     | `string` **(required)**                       | —                           | Plural noun for captions & empty states (e.g. `'payables'`).  |
| `partyLabel`       | `string` **(required)**                       | —                           | Column label for party (`'Supplier'` or `'Customer'`).        |
| `sourceLabel`      | `string` **(required)**                       | —                           | Column label for source document (`'Purchase'` or `'Order'`). |
| `sourceDisplayKey` | `'purchaseNumber' \| 'orderNumber'` **(req)** | —                           | Source property displayed in the source column.               |
| `viewLabel`        | `string`                                      | `'View Details'`            | Row action button label/tooltip.                              |
| `pageSizeOptions`  | `number[]`                                    | `DEFAULT_PAGE_SIZE_OPTIONS` | Rows-per-page dropdown options.                               |
| `currencyCode`     | `string`                                      | `DEFAULT_CURRENCY_CODE`     | Currency prefix rendered next to amounts.                     |

### Outputs

| Name             | Payload               | Description                                                  |
| ---------------- | --------------------- | ------------------------------------------------------------ |
| `viewObligation` | `FinancialObligation` | Emits when the user clicks the row/card details button.      |
| `pageChange`     | `PaginatorPageEvent`  | Emits when page index or page size changes.                  |
| `clearFilters`   | `void`                | Emits when the user clicks **Clear Filters** in empty state. |
