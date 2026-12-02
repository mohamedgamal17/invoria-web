# Dialog (`<iv-dialog>`)

- **Class:** `IvDialogComponent`
- **Selector:** `iv-dialog`
- **Import:** `import { IvDialogComponent } from '@invoria/ui';`
- **Source:** [`dialog.component.ts`](../../src/dialog/dialog.component.ts)

A modal dialog primitive built on top of [`iv-overlay`](./overlay.md) and [`iv-card`](./card.md). Supports two-way `[(visible)]` binding, positioning, sizing, header/footer slots, close button, and optional drag & resize interactions.

---

## Examples

### Basic Confirmation / Form Dialog

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IvButtonComponent, IvDialogComponent } from '@invoria/ui';

@Component({
  selector: 'app-edit-profile-modal',
  standalone: true,
  imports: [IvButtonComponent, IvDialogComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-button text="Open Dialog" (click)="dialogVisible.set(true)" />

    <iv-dialog
      [(visible)]="dialogVisible"
      header="Edit Profile"
      size="md"
      (closed)="onDialogClosed($event)"
    >
      <p>Update your account preferences below.</p>

      <div ivDialogFooter>
        <iv-button
          variant="secondary"
          appearance="outline"
          text="Cancel"
          (click)="dialogVisible.set(false)"
        />
        <iv-button text="Save" (click)="saveAndClose()" />
      </div>
    </iv-dialog>
  `,
})
export class EditProfileModalComponent {
  readonly dialogVisible = signal(false);

  saveAndClose(): void {
    this.dialogVisible.set(false);
  }

  onDialogClosed(reason: string): void {
    console.log('Dialog closed via:', reason);
  }
}
```

### Draggable & Resizable Dialog with Custom Header

```html
<iv-dialog
  [(visible)]="inspectorOpen"
  size="lg"
  position="top"
  [draggable]="true"
  [resizable]="true"
>
  <div ivDialogHeader>
    <strong>Order Inspector</strong>
  </div>

  <p>Drag the header to move or drag the bottom-right handle to resize.</p>
</iv-dialog>
```

---

## Shared API Reference

Extends [`IvBaseOverlayComponent<IvDialogCloseReason>`](../shared-api.md#5-ivbaseoverlaycomponenttclosereason):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`, `closeOnEscape`, `closeOnOutsideClick`, `closeOnBackdropClick`.
- **Inherited outputs:** `opened`, `closed` (payload type `IvDialogCloseReason`: `'outside-click' | 'escape' | 'backdrop' | 'programmatic' | 'close-button'`).
- **Closable coupling:** When `closable()` is `false`, Escape and outside-click dismissal are automatically suppressed even if `closeOnEscape` / `closeOnOutsideClick` are `true`.
- **Wired overlay events:** `IvDialogComponent` delegates rendering to `<iv-overlay mode="modal">` and forwards `opened` and `closed` (with `'close-button'` added when closed via the header `X` button or `close()`).

---

## Component API

### Models (Two-Way Bindable)

| Name      | Type      | Default | Description                          |
| --------- | --------- | ------- | ------------------------------------ |
| `visible` | `boolean` | `false` | Controls whether the dialog is open. |

### Inputs

| Name             | Type                      | Default          | Description                                                                                                                               |
| ---------------- | ------------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `position`       | `IvDialogPosition`        | `'center'`       | Viewport placement: `'center' \| 'top' \| 'bottom' \| 'left' \| 'right' \| 'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'`. |
| `size`           | `IvDialogSize` (`IvSize`) | `'md'`           | Width preset (`'xs'`–`'xl'`).                                                                                                             |
| `header`         | `string`                  | `''`             | Optional header title rendered as an `<h2>`.                                                                                              |
| `closable`       | `boolean`                 | `true`           | Shows the header close (`X`) button and permits Escape/outside-click closing.                                                             |
| `draggable`      | `boolean`                 | `false`          | Enables dragging the dialog by its header (interactive elements like buttons/inputs inside header are excluded).                          |
| `resizable`      | `boolean`                 | `false`          | Displays a bottom-right resize handle (clamped to min `280x160` and viewport bounds).                                                     |
| `closeAriaLabel` | `string`                  | `'Close dialog'` | `aria-label` on the header close button.                                                                                                  |

### Content Projection Slots

| Slot Selector              | Description                                                              |
| -------------------------- | ------------------------------------------------------------------------ |
| `[ivDialogHeader]`         | Custom header content rendered alongside/instead of the `header` string. |
| Default (`<ng-content />`) | Main scrollable dialog body content.                                     |
| `[ivDialogFooter]`         | Footer area (typically action buttons).                                  |

### Public Methods

| Method    | Description                                                                |
| --------- | -------------------------------------------------------------------------- |
| `close()` | Closes the dialog programmatically and emits `'close-button'` on `closed`. |

### Exported Types

`IvDialogPosition`, `IvDialogSize`, `IvDialogCloseReason`.

---

## Styling & Accessibility

- Scoped tokens live in [`dialog.tokens.scss`](../../src/dialog/dialog.tokens.scss) (`--iv-dialog-width-*`).
- Drag offset and resized dimensions automatically reset when the dialog re-opens.
- Interactive elements inside `[ivDialogHeader]` (or elements marked `[data-dialog-no-drag]`) do not trigger dragging.
