# Financial Obligation Overview Card (`<app-financial-obligation-overview-card>`)

- **Class:** `FinancialObligationOverviewCardComponent`
- **Selector:** `app-financial-obligation-overview-card`
- **Import:** `import { FinancialObligationOverviewCardComponent } from '@invoria/ui';`
- **Source:** [`financial-obligation-overview-card.component.ts`](../../src/ui/financial-obligation-overview-card/financial-obligation-overview-card.component.ts)

A 3-card overview grid shared by Payable and Receivable detail pages, showing entity metadata (with copy-to-clipboard buttons and router links to party/source), financial amounts with a **Settle** action, and an audit trail.

---

## Examples

```html
<app-financial-obligation-overview-card
  [obligation]="payable()"
  entityLabel="Payable"
  partyLabel="Supplier"
  sourceLabel="Purchase Order"
  partyRoute="/suppliers"
  sourceRoute="/purchase-orders"
  sourceDisplayKey="purchaseNumber"
  (settleRequest)="openSettleModal()"
/>
```

---

## Component API

> Standalone `<iv-card>` + `<iv-button>` composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name               | Type                                          | Default                 | Description                                               |
| ------------------ | --------------------------------------------- | ----------------------- | --------------------------------------------------------- |
| `obligation`       | `FinancialObligation` **(required)**          | —                       | Obligation entity to display.                             |
| `entityLabel`      | `string` **(required)**                       | —                       | Singular label (`'Payable'` or `'Receivable'`).           |
| `partyLabel`       | `string` **(required)**                       | —                       | Counterparty label (`'Supplier'` or `'Customer'`).        |
| `sourceLabel`      | `string` **(required)**                       | —                       | Source document label (`'Purchase Order'` or `'Order'`).  |
| `partyRoute`       | `string` **(required)**                       | —                       | Base route path for linking to `[partyRoute, partyId]`.   |
| `sourceRoute`      | `string` **(required)**                       | —                       | Base route path for linking to `[sourceRoute, sourceId]`. |
| `sourceDisplayKey` | `'purchaseNumber' \| 'orderNumber'` **(req)** | —                       | Source property rendered as link text.                    |
| `currencyCode`     | `string`                                      | `DEFAULT_CURRENCY_CODE` | Currency code prefix for amounts.                         |

### Outputs

| Name            | Payload | Description                                                                 |
| --------------- | ------- | --------------------------------------------------------------------------- |
| `settleRequest` | `void`  | Emits when the user clicks **Settle** (shown when `outstandingAmount > 0`). |
