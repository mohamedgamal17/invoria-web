# Settlements Tab (`<app-settlements-tab>`)

- **Class:** `SettlementsTabComponent`
- **Selector:** `app-settlements-tab`
- **Import:** `import { SettlementsTabComponent } from '@invoria/ui';`
- **Source:** [`settlements-tab.component.ts`](../../src/ui/settlements-tab/settlements-tab.component.ts)

An embedded tab panel displaying settlement history sorted newest-first, a summary footer (`Total Settlements` and `Total Settled`), a **Record Settlement** button when `outstandingAmount > 0`, and an empty state when no settlements exist.

---

## Examples

```html
<app-settlements-tab
  [settlements]="payable().settlements"
  [outstandingAmount]="payable().outstandingAmount"
  entityName="payable"
  (settleRequest)="openSettleModal()"
/>
```

---

## Component API

> Standalone `<app-surface-card>`, `<app-empty-state>`, and `<iv-button>` composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name                | Type                    | Default                 | Description                                                              |
| ------------------- | ----------------------- | ----------------------- | ------------------------------------------------------------------------ |
| `settlements`       | `FinancialSettlement[]` | `[]`                    | Array of recorded settlements (sorted newest-first internally).          |
| `currencyCode`      | `string`                | `DEFAULT_CURRENCY_CODE` | Currency code displayed next to amounts.                                 |
| `outstandingAmount` | `number`                | `0`                     | Remaining balance (`0` hides the **Record Settlement** button).          |
| `entityName`        | `string`                | `'record'`              | Noun used in the empty state message (e.g. `'payable'`, `'receivable'`). |

### Outputs

| Name            | Payload | Description                                       |
| --------------- | ------- | ------------------------------------------------- |
| `settleRequest` | `void`  | Emits when the user clicks **Record Settlement**. |
