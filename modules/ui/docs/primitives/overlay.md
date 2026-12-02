# Overlay (`<iv-overlay>`)

- **Class:** `IvOverlayComponent`
- **Selector:** `iv-overlay`
- **Helpers:** `IvOverlayStackService`, `computeAnchoredPosition`
- **Import:** `import { IvOverlayComponent, IvOverlayStackService, computeAnchoredPosition } from '@invoria/ui';`
- **Source:** [`overlay.component.ts`](../../src/overlay/overlay/overlay.component.ts)

The foundational portal primitive powering [`<iv-overlay-panel>`](./overlay-panel.md), [`<iv-dialog>`](./dialog.md), [`<iv-menu>`](./menu.md), and [`<iv-select>`](./select.md). Supports `anchored`, `drawer`, and `modal` modes, portals to `document.body`, coordinates stacked overlays via `IvOverlayStackService`, locks body scroll via reference counting, and performs viewport-aware flipping for anchored positioning.

> For popovers with a built-in header/close/footer card, prefer [`<iv-overlay-panel>`](./overlay-panel.md). For modal dialogs, prefer [`<iv-dialog>`](./dialog.md).

---

## Examples

### Slide-Over Drawer

```html
<iv-button text="Open Filters" (click)="drawerOpen.set(true)" />

<iv-overlay [(open)]="drawerOpen" mode="drawer" placement="right" ariaLabel="Filter drawer">
  <div class="p-4">
    <h3>Filters</h3>
    <p>Drawer content goes here.</p>
  </div>
</iv-overlay>
```

### Vetoing Outside-Click Dismissal

```html
<iv-overlay [(open)]="overlayOpen" mode="modal" (outsideClick)="onOutsideClick($event)">
  <p>Has unsaved changes</p>
</iv-overlay>
```

```typescript
onOutsideClick(event: PointerEvent): void {
  if (this.hasUnsavedChanges()) {
    event.preventDefault(); // Prevents auto-close
  }
}
```

---

## Shared API Reference

Extends [`IvBaseOverlayComponent<IvOverlayCloseReason>`](../shared-api.md#5-ivbaseoverlaycomponenttclosereason):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`, `closeOnEscape`, `closeOnOutsideClick`, `closeOnBackdropClick`.
- **Inherited outputs:** `beforeOpen`, `opened`, `beforeClose`, `closed`, `visibleChange`, `outsideClick`, `backdropClick`, `escapeKeyClose` (`IvOverlayCloseReason`: `'outside-click' | 'escape' | 'backdrop' | 'programmatic'`).

---

## Component API

### Models (Two-Way Bindable)

| Name   | Type      | Default | Description                           |
| ------ | --------- | ------- | ------------------------------------- |
| `open` | `boolean` | `false` | Controls whether the overlay is open. |

### Inputs

| Name               | Type                                   | Default          | Description                                                                                                                  |
| ------------------ | -------------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `mode`             | `IvOverlayMode`                        | `'anchored'`     | Overlay behavior: `'anchored' \| 'drawer' \| 'modal'`.                                                                       |
| `placement`        | `IvOverlayPlacement`                   | `'bottom-start'` | Anchored placement (`'top'`, `'bottom-start'`, etc.), drawer side (`'left' \| 'right' \| 'top' \| 'bottom'`), or `'center'`. |
| `offset`           | `IvOverlayOffset`                      | `8`              | Pixel offset from anchor (`number` or `{ mainAxis?, crossAxis? }`).                                                          |
| `anchor`           | `IvOverlayAnchor \| null \| undefined` | `null`           | Anchor element (`HTMLElement` or `ElementRef<HTMLElement>`) in `anchored` mode.                                              |
| `backdrop`         | `boolean \| null`                      | `null`           | Show backdrop (`null` defaults to `false` for `anchored`, `true` for `drawer`/`modal`).                                      |
| `lockScroll`       | `boolean \| null`                      | `null`           | Lock body scroll (`null` defaults to `false` for `anchored`, `true` for `drawer`/`modal`).                                   |
| `matchAnchorWidth` | `boolean`                              | `false`          | Sets panel width equal to anchor width in `anchored` mode.                                                                   |
| `role`             | `string \| null`                       | `null`           | ARIA role (`null` defaults to `'region'` for `anchored`, `'dialog'` for `drawer`/`modal`).                                   |
| `ariaModal`        | `boolean \| null`                      | `null`           | Sets `aria-modal="true"` (`null` defaults to `mode !== 'anchored'`).                                                         |
| `backdropClass`    | `string`                               | `''`             | Extra CSS class(es) on the backdrop element.                                                                                 |
| `panelId`          | `string`                               | `''`             | Optional `id` attribute on the inner overlay panel.                                                                          |
| `animated`         | `boolean`                              | `true`           | Enables open/close transitions (automatically skipped under `prefers-reduced-motion`).                                       |
| `closeDuration`    | `number`                               | `150`            | Close animation duration in ms before portal teardown.                                                                       |

### Companion Service & Utility

- **`IvOverlayStackService`** (`providedIn: 'root'`): Tracks open overlay stack order (`register`, `unregister`, `isTopmost`) and reference-counted `document.body` scroll locking (`acquireScrollLock`, `releaseScrollLock`).
- **`computeAnchoredPosition(params)`**: Pure helper computing fixed viewport `{ top, left, placement }` with automatic opposite-side flip and viewport clamping.

### Exported Types

`IvOverlayMode`, `IvOverlayDrawerPlacement`, `IvOverlayAnchoredPlacement`, `IvOverlayPlacement`, `IvOverlayCloseReason`, `IvOverlayAnchor`, `IvOverlayOffset`.

---

## Styling & Accessibility

- Scoped tokens live in [`overlay.tokens.scss`](../../src/overlay/overlay/overlay.tokens.scss) (`--iv-overlay-z-index`, `--iv-overlay-backdrop-bg`, `--iv-overlay-panel-bg`, `--iv-overlay-panel-fg`).
- Restores focus to the previously focused element when closed and respects `prefers-reduced-motion: reduce`.
