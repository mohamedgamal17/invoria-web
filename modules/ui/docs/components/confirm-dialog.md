# Confirm Dialog (`<iv-confirm-dialog>`)

- **Class:** `IvConfirmDialogComponent`
- **Service:** `IvConfirmDialogService`
- **Selector:** `iv-confirm-dialog`
- **Import:** `import { IvConfirmDialogComponent, IvConfirmDialogService, type IvConfirmDialogOptions, type IvConfirmDialogSeverity } from '@invoria/ui';`
- **Source:** [`confirm-dialog.component.ts`](../../src/confirm-dialog/confirm-dialog.component.ts), [`confirm-dialog.service.ts`](../../src/confirm-dialog/confirm-dialog.service.ts)

Single app-wide confirmation host and facade built on `<iv-dialog>`/`<iv-button>` (zero PrimeNG dependencies). The host lives once in the shell (`modules/shell/src/app/app.html`).

---

## Host Setup

```html
<!-- modules/shell/src/app/app.html -->
<iv-confirm-dialog />
```

```typescript
import { IvConfirmDialogComponent } from '@invoria/ui';

@Component({
  imports: [IvConfirmDialogComponent, ...],
  templateUrl: './app.html',
})
export class AppComponent {}
```

No `ConfirmationService` provider or `<p-confirmDialog>` host is required.

---

## Usage

Inject `IvConfirmDialogService` and subscribe to the returned `Observable<boolean>`:

```typescript
import { inject } from '@angular/core';
import { IvConfirmDialogService } from '@invoria/ui';

private readonly confirmDialogService = inject(IvConfirmDialogService);

onDeleteCustomer(customer: Customer): void {
  this.confirmDialogService
    .confirm({
      header: 'Delete Customer',
      message: `Are you sure you want to delete "${customer.name}"?`,
      severity: 'danger',
      acceptLabel: 'Delete',
    })
    .subscribe((accepted) => {
      if (accepted) {
        this.store.dispatch(CUSTOMERS_ACTIONS.deleteCustomer({ id: customer.id }));
      }
    });
}
```

`confirm()` resolves `true` on accept and `false` on reject or unexpected dismissal. The dialog intentionally has no Escape shortcut, close icon, or outside-click dismissal; focus starts on the reject button.

### Options (`IvConfirmDialogOptions`)

| Option        | Type                      | Default                   | Description                                                     |
| ------------- | ------------------------- | ------------------------- | --------------------------------------------------------------- |
| `header`      | `string`                  | — (required)              | Dialog title.                                                   |
| `message`     | `string`                  | — (required)              | Dialog body question.                                           |
| `severity`    | `IvConfirmDialogSeverity` | primary/default visual    | Accept-button tone (`'danger'`, `'warn'`, `'success'`, etc.).   |
| `acceptLabel` | `string`                  | `'Confirm'`               | Accept button label. Use explicit labels for destructive actions. |
| `rejectLabel` | `string`                  | `'Cancel'`                | Reject button label.                                            |
| `icon`        | `IvIcon` (Lucide data)    | `AlertTriangle`           | Icon shown in the confirmation badge.                           |

For destructive actions pass `severity: 'danger'` and an explicit `acceptLabel` (for example `'Delete'`).

---

## Service API

| Member                    | Description                                                                 |
| ------------------------- | --------------------------------------------------------------------------- |
| `activeRequest`           | Signal holding the active confirmation request, or `null`.                  |
| `confirm(options)`        | Opens the dialog and returns `Observable<boolean>`.                         |
| `accept()`                | Accepts the active request (`true`).                                        |
| `reject()`                | Rejects the active request (`false`).                                       |
| `handleDialogHidden()`    | Settles a pending request as rejected when the dialog closes unexpectedly.  |

---

## Testing

Stub the shared service in specs:

```typescript
{ provide: IvConfirmDialogService, useValue: { confirm: vi.fn().mockReturnValue(of(true)) } }
```

Never mock raw PrimeNG `ConfirmationService`.
