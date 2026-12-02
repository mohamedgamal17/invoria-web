# Overlay Panel (`<iv-overlay-panel>`)

- **Class:** `IvOverlayPanelComponent`
- **Selector:** `iv-overlay-panel`
- **Import:** `import { IvOverlayPanelComponent } from '@invoria/ui';`
- **Source:** [`overlay-panel.component.ts`](../../src/overlay/overlay-panel/overlay-panel.component.ts)

An anchored popover card built on [`<iv-overlay mode="anchored">`](./overlay.md) with an optional header, close icon button, footer slot, and imperative `show()`, `hide()`, and `toggle()` helpers.

---

## Examples

### Imperative Toggle on Button Click

```html
<iv-button text="Details" (click)="infoPanel.toggle($event.currentTarget)" />

<iv-overlay-panel #infoPanel header="Quick Summary" [showCloseIcon]="true" placement="bottom-end">
  <p>3 pending shipments ready for dispatch.</p>

  <div footer>
    <iv-button size="sm" text="View All" (click)="infoPanel.hide()" />
  </div>
</iv-overlay-panel>
```

### Declarative Binding

```html
<button #anchorBtn type="button" (click)="panelOpen.set(!panelOpen())">Options</button>

<iv-overlay-panel [(open)]="panelOpen" [anchor]="anchorBtn" [matchAnchorWidth]="true">
  <p>Anchored popover content</p>
</iv-overlay-panel>
```

---

## Shared API Reference

Extends [`IvBaseOverlayComponent<IvOverlayCloseReason>`](../shared-api.md#5-ivbaseoverlaycomponenttclosereason):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`, `closeOnEscape`, `closeOnOutsideClick`, `closeOnBackdropClick`.
- **Inherited outputs:** `opened` and `closed` forwarded from the inner `<iv-overlay>` (`IvOverlayCloseReason`).

---

## Component API

### Models (Two-Way Bindable)

| Name   | Type      | Default | Description                        |
| ------ | --------- | ------- | ---------------------------------- |
| `open` | `boolean` | `false` | Controls popover panel visibility. |

### Inputs

| Name                | Type                                        | Default          | Description                                                         |
| ------------------- | ------------------------------------------- | ---------------- | ------------------------------------------------------------------- |
| `anchor`            | `IvOverlayPanelAnchor \| null \| undefined` | `null`           | Anchor element (`HTMLElement` or `ElementRef<HTMLElement>`).        |
| `placement`         | `IvOverlayPanelPlacement`                   | `'bottom-start'` | Preferred anchored placement (`IvOverlayAnchoredPlacement`).        |
| `offset`            | `IvOverlayPanelOffset`                      | `8`              | Pixel offset from anchor (`number` or `{ mainAxis?, crossAxis? }`). |
| `matchAnchorWidth`  | `boolean`                                   | `false`          | Matches panel width to the anchor element width.                    |
| `header`            | `string`                                    | `''`             | Optional header title text.                                         |
| `showCloseIcon`     | `boolean`                                   | `false`          | Shows a close (`X`) button in the panel header.                     |
| `closeAriaLabel`    | `string`                                    | `'Close panel'`  | `aria-label` on the close button.                                   |
| `contentStyleClass` | `string`                                    | `''`             | Extra CSS class(es) applied to the inner content wrapper.           |

### Content Projection Slots

| Slot Selector              | Description                                                   |
| -------------------------- | ------------------------------------------------------------- |
| `[header]`                 | Custom header content rendered alongside/instead of `header`. |
| Default (`<ng-content />`) | Main popover body content.                                    |
| `[footer]`                 | Optional footer area below the body.                          |

### Public Methods

| Method                  | Description                                               |
| ----------------------- | --------------------------------------------------------- |
| `show(targetAnchor?)`   | Opens the panel, optionally switching the anchor element. |
| `hide()`                | Closes the panel.                                         |
| `toggle(targetAnchor?)` | Toggles panel visibility, optionally updating the anchor. |

### Exported Types

`IvOverlayPanelPlacement`, `IvOverlayPanelAnchor`, `IvOverlayPanelOffset`.

---

## Styling & Accessibility

- Scoped tokens live in [`overlay-panel.tokens.scss`](../../src/overlay/overlay-panel/overlay-panel.tokens.scss) (`--iv-overlay-panel-header-gap`, `--iv-overlay-panel-close-size`, `--iv-overlay-panel-close-color`).
- Uses `effectiveAriaLabel` falling back from `ariaLabel()` → `header()` → `'Overlay Panel'`.
