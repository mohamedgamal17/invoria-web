# Confirm Dialog (`<app-confirm-dialog>`) & `ConfirmDialogService`

- **Component:** `ConfirmDialogComponent` (`app-confirm-dialog`)
- **Service:** `ConfirmDialogService` (`providedIn: 'root'`)
- **Import:** `import { ConfirmDialogComponent, ConfirmDialogService, type ConfirmDialogOptions } from '@invoria/ui';`
- **Source:** [`confirm-dialog.component.ts`](../../src/ui/confirm-dialog/confirm-dialog.component.ts) · [`confirm-dialog.service.ts`](../../src/ui/confirm-dialog/confirm-dialog.service.ts)

App-wide confirmation dialog facade. A single `<app-confirm-dialog />` host lives in the shell (`app.html`), while feature pages inject `ConfirmDialogService` and subscribe to `confirm()` — never rendering `<p-confirmDialog>` or injecting PrimeNG `ConfirmationService` directly.

---

## Examples

### Triggering Confirmation from a Smart Page

```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ConfirmDialogService } from '@invoria/ui';

@Component({
  selector: 'app-product-actions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<button type="button" (click)="deleteProduct('Widget')">Delete</button>`,
})
export class ProductActionsComponent {
  private readonly confirmDialog = inject(ConfirmDialogService);

  deleteProduct(productName: string): void {
    this.confirmDialog
      .confirm({
        header: 'Delete Product',
        message: `Are you sure you want to delete "${productName}"?`,
        severity: 'danger',
        acceptLabel: 'Delete',
        rejectLabel: 'Cancel',
      })
      .subscribe((accepted) => {
        if (accepted) {
          // Dispatch delete action or call API service
        }
      });
  }
}
```

### Root Host Setup (`app.html`)

```html
<app-confirm-dialog />
```

---

## Service & Component API

> Standalone PrimeNG-backed composite component (does not inherit from `IvBase*` directives).

### `ConfirmDialogService.confirm(options: ConfirmDialogOptions): Observable<boolean>`

Emits `true` when accepted and `false` when rejected or dismissed (Cancel, close, or Escape), then completes.

| Option        | Type                    | Default                        | Description                                                                                                               |
| ------------- | ----------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `header`      | `string` **(required)** | —                              | Dialog title.                                                                                                             |
| `message`     | `string` **(required)** | —                              | Confirmation question/body.                                                                                               |
| `severity`    | `ConfirmDialogSeverity` | `undefined` (primary)          | Accept button severity (`'success' \| 'info' \| 'warn' \| 'danger' \| 'help' \| 'primary' \| 'secondary' \| 'contrast'`). |
| `acceptLabel` | `string`                | `'Confirm'`                    | Accept button label.                                                                                                      |
| `rejectLabel` | `string`                | `'Cancel'`                     | Reject button label (always outlined secondary).                                                                          |
| `icon`        | `string`                | `'pi pi-exclamation-triangle'` | PrimeIcons class for the warning icon.                                                                                    |

### `ConfirmDialogComponent`

Accepts **no inputs or outputs**; notifies `ConfirmDialogService.handleDialogHidden()` if the dialog closes without explicit accept/reject.
