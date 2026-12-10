# Settle Modal (`<app-settle-modal>`)

- **Class:** `SettleModalComponent`
- **Selector:** `app-settle-modal`
- **Import:** `import { SettleModalComponent } from '@invoria/ui';`
- **Source:** [`settle-modal.component.ts`](../../src/ui/settle-modal/settle-modal.component.ts)

A modal dialog shared by Payables and Receivables for recording a settlement payment. Validates that the entered amount is greater than zero and does not exceed `outstandingAmount`, provides a **Fill full amount** shortcut, and disables inputs while submitting.

---

## Examples

```html
<app-settle-modal
  [(visible)]="settleModalOpen"
  [outstandingAmount]="obligation().outstandingAmount"
  [settling]="isSettling()"
  (settle)="submitSettlement($event)"
  (cancel)="settleModalOpen.set(false)"
/>
```

---

## Component API

> Standalone `<iv-dialog>`, `<iv-card>`, `<iv-label>`, `<iv-number-input>`, and `<iv-button>` composite component (deprecated; does not inherit from `IvBase*` directives).

### Models (Two-Way Bindable)

| Name      | Type      | Default | Description                                                      |
| --------- | --------- | ------- | ---------------------------------------------------------------- |
| `visible` | `boolean` | `false` | Controls dialog visibility (resets form to `0` whenever opened). |

### Inputs

| Name                | Type      | Default                 | Description                                                   |
| ------------------- | --------- | ----------------------- | ------------------------------------------------------------- |
| `outstandingAmount` | `number`  | `0`                     | Maximum payable/receivable balance allowed.                   |
| `currencyCode`      | `string`  | `DEFAULT_CURRENCY_CODE` | Currency code displayed in header and input label.            |
| `settling`          | `boolean` | `false`                 | Disables form fields and shows loading spinner on **Settle**. |

### Outputs

| Name     | Payload  | Description                                           |
| -------- | -------- | ----------------------------------------------------- |
| `settle` | `number` | Emits the validated settlement amount on form submit. |
| `cancel` | `void`   | Emits when the user clicks **Cancel**.                |
