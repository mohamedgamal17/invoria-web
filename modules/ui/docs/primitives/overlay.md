# Overlay (`<iv-overlay>`)

- **Class:** `IvOverlayComponent`
- **Selector:** `iv-overlay`
- **Helpers:** `IvOverlayStackService`, `computeAnchoredPosition`, `createOverlayDelayController`
- **Import:** `import { IvOverlayComponent, IvOverlayStackService, computeAnchoredPosition, createOverlayDelayController } from '@invoria/ui';`
- **Source:** [`overlay.component.ts`](../../src/overlay/overlay/overlay.component.ts)

The single generic portal primitive powering [`<iv-dialog>`](./dialog.md), [`<iv-menu>`](./menu.md), [`<iv-select>`](./select.md), [`<iv-tooltip>`](./tooltip.md), [`<iv-navigation-menu>`](./navigation-menu.md), [`<iv-navigation-item>`](./navigation-item.md), [`<iv-tree-item>`](./tree-item.md), `<iv-autocomplete>`, and `<app-autosearch>`.

`<iv-overlay>` has no `mode` input. High-level components compose modals, dialogs, drawers, popovers, dropdowns, and flyouts directly by supplying explicit behavior inputs (`anchor`, `backdrop`, `lockScroll`, `role`, `ariaModal`, `autoFocus`) and styling/animating via `rootStyleClass` and `styleClass`.

---

## Examples

### Anchored Popover / Dropdown

```html
<button #trigger type="button" (click)="menu.toggle(trigger)">Actions</button>

<iv-overlay #menu placement="bottom-start" [offset]="8" ariaLabel="Actions menu">
  <div class="flex flex-col gap-1">
    <button type="button" (click)="menu.hide()">Edit</button>
    <button type="button" (click)="menu.hide()">Delete</button>
  </div>
</iv-overlay>
```

### Slide-Over Drawer

```html
<iv-button text="Open Filters" (click)="drawerOpen.set(true)" />

<iv-overlay
  [(open)]="drawerOpen"
  [backdrop]="true"
  [lockScroll]="true"
  role="dialog"
  [ariaModal]="true"
  [autoFocus]="true"
  rootStyleClass="justify-end items-stretch"
  styleClass="h-full w-96 max-w-full rounded-none"
  ariaLabel="Filter drawer"
>
  <div class="p-4">
    <h3>Filters</h3>
    <p>Drawer content goes here.</p>
  </div>
</iv-overlay>
```

### Vetoing Outside-Click Dismissal

```html
<iv-overlay
  [(open)]="overlayOpen"
  [backdrop]="true"
  [lockScroll]="true"
  role="dialog"
  [ariaModal]="true"
  (outsideClick)="onOutsideClick($event)"
>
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

| Name               | Type                                   | Default          | Description                                                                                                 |
| ------------------ | -------------------------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------- |
| `anchor`           | `IvOverlayAnchor \| null \| undefined` | `null`           | Anchor element (`HTMLElement` or `ElementRef<HTMLElement>`). Enables anchored mode.                         |
| `placement`        | `IvOverlayPlacement`                   | `'bottom-start'` | Preferred anchored placement (`'top'`, `'bottom-start'`, etc.) exposed as `data-placement`.                 |
| `offset`           | `IvOverlayOffset`                      | `8`              | Pixel offset from anchor (`number` or `{ mainAxis?, crossAxis? }`).                                         |
| `matchAnchorWidth` | `boolean`                              | `false`          | Sets panel width (or min-width) equal to anchor width when anchored.                                        |
| `anchorWidthMode`  | `IvOverlayAnchorWidthMode`             | `'exact'`        | Controls whether `matchAnchorWidth` applies `width` (`'exact'`) or `min-width` (`'min'`).                   |
| `backdrop`         | `boolean`                              | `false`          | Renders a full-viewport backdrop behind the panel.                                                          |
| `lockScroll`       | `boolean`                              | `false`          | Locks `document.body` scroll via `IvOverlayStackService` ref counting while open.                           |
| `role`             | `string`                               | `'region'`       | ARIA role on the overlay panel element.                                                                     |
| `ariaModal`        | `boolean`                              | `false`          | Sets `aria-modal="true"` on the overlay panel element.                                                      |
| `autoFocus`        | `boolean`                              | `false`          | Moves focus to the overlay panel element on open.                                                           |
| `rootStyleClass`   | `string`                               | `''`             | Extra CSS class(es) on the `.iv-overlay-root` flex container (positioning & animations).                    |
| `backdropClass`    | `string`                               | `''`             | Extra CSS class(es) on the backdrop element.                                                                |
| `panelId`          | `string`                               | `''`             | Optional `id` attribute on the inner overlay panel.                                                         |
| `animated`         | `boolean`                              | `true`           | Enables open/close transitions (automatically skipped under `prefers-reduced-motion`).                      |
| `closeDuration`    | `number`                               | `150`            | Close animation duration in ms before portal teardown.                                                      |
| `interactive`      | `boolean`                              | `true`           | Enables pointer events and `tabindex="-1"` on the panel. Set `false` for passive overlays such as tooltips. |
| `restoreFocus`     | `boolean`                              | `true`           | Captures the previously focused element on open and restores focus on close.                                |
| `trackViewport`    | `boolean`                              | `true`           | Attaches `resize` and capturing `scroll` listeners to reposition anchored overlays.                         |
| `unstyled`         | `boolean`                              | `false`          | Omits default surface background, border, radius, shadow, padding, and scroll overflow.                     |
| `layer`            | `IvOverlayLayer`                       | `'default'`      | Semantic z-index layer (`'default'`, `'popover'`, `'modal'`, `'tooltip'`).                                  |

### Imperative Methods

| Method                  | Description                                                       |
| ----------------------- | ----------------------------------------------------------------- |
| `show(targetAnchor?)`   | Opens the overlay, optionally overriding the anchor element.      |
| `hide()`                | Closes the overlay.                                               |
| `toggle(targetAnchor?)` | Toggles the overlay open state, optionally overriding the anchor. |

### Companion Service & Utility

- **`IvOverlayStackService`** (`providedIn: 'root'`): Tracks open overlay stack order (`register`, `unregister`, `isTopmost`) and reference-counted `document.body` scroll locking (`acquireScrollLock`, `releaseScrollLock`).
- **`computeAnchoredPosition(params)`**: Pure helper computing fixed viewport `{ top, left, placement }` with automatic opposite-side flip and viewport clamping.
- **`createOverlayDelayController(destroyRef)`**: Reusable show/hide delay timer controller for hover- and focus-triggered overlays (used by `IvTooltipDirective` and `IvNavigationItemComponent`). Automatically clears pending timers on destroy.

### Exported Types

`IvOverlayAnchoredPlacement`, `IvOverlayPlacement`, `IvOverlayCloseReason`, `IvOverlayAnchor`, `IvOverlayAnchorWidthMode`, `IvOverlayOffset`, `IvOverlayLayer`, `IvOverlayDelayController`.

---

## Styling & Accessibility

- Scoped tokens live in [`overlay.tokens.scss`](../../src/overlay/overlay/overlay.tokens.scss) (`--iv-overlay-z-index`, `--iv-overlay-z-index-popover`, `--iv-overlay-z-index-modal`, `--iv-overlay-z-index-tooltip`, `--iv-overlay-backdrop-bg`, `--iv-overlay-panel-bg`, `--iv-overlay-panel-fg`, `--iv-overlay-panel-border`, `--iv-overlay-panel-radius`, `--iv-overlay-panel-shadow`, `--iv-overlay-panel-padding`, `--iv-overlay-transition-duration`, `--iv-overlay-transition-ease`).
- Restores focus to the previously focused element when closed (unless `restoreFocus` is `false`) and respects `prefers-reduced-motion: reduce`.
