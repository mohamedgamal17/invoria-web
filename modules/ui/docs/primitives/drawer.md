# Drawer (`<iv-drawer>`)

- **Class:** `IvDrawerComponent`
- **Selector:** `iv-drawer`
- **Bundle:** `IV_DRAWER_COMPONENTS`
- **Import:** `import { IV_DRAWER_COMPONENTS } from '@invoria/ui';` (or individual classes)
- **Source:** [`src/drawer/`](../../src/drawer/)

A composable, modern slide-over drawer primitive built on top of [`<iv-overlay>`](./overlay.md). Supports all screen edge positions (`left`, `right`, `top`, `bottom`, plus RTL-aware `start` and `end`), GPU-accelerated slide animations, light/dark semantic tokens, flexible design variants (`default`, `floating`, `flush`), and size presets (`xs`–`xl`, `full`).

---

## Composable Anatomy

```text
<iv-drawer>                          Root portal, backdrop, slide animation, close button, optional handle
├── <iv-drawer-header>               Optional header container (auto-collapses if empty & !closable)
│   ├── <iv-drawer-title>            Primary heading text
│   └── <iv-drawer-description>      Muted supporting text below title
├── <iv-drawer-body>                 Scrollable body container (sticky header & footer stay pinned)
└── <iv-drawer-footer>               Optional action footer (auto-collapses if empty)
```

Attribute slot fallbacks `[ivDrawerHeader]` and `[ivDrawerFooter]` are also supported for custom markup.

---

## Examples

### Basic Composable Drawer (Right Edge)

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IV_DRAWER_COMPONENTS, IvButtonComponent } from '@invoria/ui';

@Component({
  selector: 'app-customer-drawer-demo',
  standalone: true,
  imports: [IvButtonComponent, ...IV_DRAWER_COMPONENTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './customer-drawer-demo.component.html',
})
export class CustomerDrawerDemoComponent {
  readonly drawerVisible = signal(false);

  saveAndClose(): void {
    this.drawerVisible.set(false);
  }
}
```

```html
<iv-button text="Open Drawer" (click)="drawerVisible.set(true)" />

<iv-drawer [(visible)]="drawerVisible" position="right" size="md">
  <iv-drawer-header>
    <iv-drawer-title>Edit Customer</iv-drawer-title>
    <iv-drawer-description>Update contact details and billing preferences.</iv-drawer-description>
  </iv-drawer-header>

  <iv-drawer-body>
    <p>Place your form fields or detail panels here.</p>
  </iv-drawer-body>

  <iv-drawer-footer>
    <iv-button
      variant="secondary"
      appearance="outline"
      text="Cancel"
      (click)="drawerVisible.set(false)"
    />
    <iv-button text="Save Changes" (click)="saveAndClose()" />
  </iv-drawer-footer>
</iv-drawer>
```

### Bottom Sheet with Handle Bar

```html
<iv-drawer [(visible)]="filtersOpen" position="bottom" size="md" [showHandle]="true">
  <iv-drawer-header>
    <iv-drawer-title>Filter Results</iv-drawer-title>
  </iv-drawer-header>

  <iv-drawer-body>
    <p>Mobile-friendly bottom sheet with a subtle handle indicator.</p>
  </iv-drawer-body>
</iv-drawer>
```

### Floating Sheet Variant

```html
<iv-drawer [(visible)]="inspectorOpen" position="end" size="sm" variant="floating">
  <iv-drawer-header>
    <iv-drawer-title>Inspector</iv-drawer-title>
    <iv-drawer-description>Detached from the viewport edge with rounded corners.</iv-drawer-description>
  </iv-drawer-header>
  <iv-drawer-body>Details content here.</iv-drawer-body>
</iv-drawer>
```

### Flush & Non-Modal Side Panel

```html
<iv-drawer
  [(visible)]="panelOpen"
  position="left"
  size="lg"
  variant="flush"
  [backdrop]="false"
  [lockScroll]="false"
>
  <iv-drawer-body>
    <!-- Edge-to-edge table, map, or custom split view -->
  </iv-drawer-body>
</iv-drawer>
```

---

## Shared API Reference

`IvDrawerComponent` extends [`IvBaseOverlayComponent<IvDrawerCloseReason>`](../shared-api.md#5-ivbaseoverlaycomponenttclosereason):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`, `closeOnEscape`, `closeOnOutsideClick`, `closeOnBackdropClick`.
- **Inherited outputs:** `beforeOpen`, `opened`, `beforeClose`, `closed`, `visibleChange`, `outsideClick`, `backdropClick`, `escapeKeyClose`.
- **Close reasons (`IvDrawerCloseReason`):** `'outside-click' | 'escape' | 'backdrop' | 'programmatic' | 'close-button'`.
- **Closable coupling:** When `closable()` is `false`, Escape, outside-click, and backdrop dismissal are automatically suppressed even if `closeOnEscape`, `closeOnOutsideClick`, or `closeOnBackdropClick` are `true`.

All composable sub-components (`iv-drawer-header`, `iv-drawer-title`, `iv-drawer-description`, `iv-drawer-body`, `iv-drawer-footer`) extend [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent) (`styleClass`, `ariaLabel`, `domId`).

---

## Component API

### Models (Two-Way Bindable)

| Name      | Type      | Default | Description                          |
| --------- | --------- | ------- | ------------------------------------ |
| `visible` | `boolean` | `false` | Controls whether the drawer is open. |

### Inputs

| Name             | Type               | Default          | Description                                                                        |
| ---------------- | ------------------ | ---------------- | ---------------------------------------------------------------------------------- |
| `position`       | `IvDrawerPosition` | `'right'`        | Screen edge: `'left' \| 'right' \| 'top' \| 'bottom' \| 'start' \| 'end'`.         |
| `size`           | `IvDrawerSize`     | `'md'`           | Width (`left`/`right`/`start`/`end`) or height (`top`/`bottom`): `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`. |
| `variant`        | `IvDrawerVariant`  | `'default'`      | Visual style: `'default'` (docked), `'floating'` (inset rounded), `'flush'` (zero body padding). |
| `backdrop`       | `boolean`          | `true`           | Shows dimming backdrop and sets `aria-modal="true"` (omitted when `false` for non-modal side drawers). |
| `lockScroll`     | `boolean`          | `true`           | Locks document scroll while open (ref-counted across stacked overlays).            |
| `closable`       | `boolean`          | `true`           | Shows close (`X`) button and permits Escape / backdrop / outside-click dismissal.  |
| `showHandle`     | `boolean`          | `false`          | Displays a subtle pill handle indicator on the inner edge (ideal for sheets).      |
| `closeAriaLabel` | `string`           | `'Close drawer'` | Accessible `aria-label` on the header close button.                                |
| `closeDuration`  | `number`           | `240`            | Exit animation duration in ms synced with `<iv-overlay>` portal teardown.          |

### Content Projection Slots

| Component / Slot                     | Description                                                        |
| ------------------------------------ | ------------------------------------------------------------------ |
| `iv-drawer-header`, `[ivDrawerHeader]` | Header content area rendered beside the optional close button.   |
| `iv-drawer-body` / default slot      | Main scrollable body content (`overscroll-behavior: contain`).     |
| `iv-drawer-footer`, `[ivDrawerFooter]` | Sticky footer action row (auto-hidden when empty).               |

### Public Methods

| Method    | Description                                                                 |
| --------- | --------------------------------------------------------------------------- |
| `close()` | Closes the drawer programmatically and emits `'close-button'` on `closed`. |

### Exported Types & Bundle

- `IV_DRAWER_COMPONENTS` — `[IvDrawerComponent, IvDrawerHeaderComponent, IvDrawerTitleComponent, IvDrawerDescriptionComponent, IvDrawerBodyComponent, IvDrawerFooterComponent]`
- `IvDrawerPosition`, `IvDrawerSize`, `IvDrawerVariant`, `IvDrawerCloseReason`

---

## Design Tokens & Light/Dark Theming

Scoped tokens live in [`drawer.tokens.scss`](../../src/drawer/drawer/drawer.tokens.scss) and are applied to `:host`, `.iv-drawer-overlay-root`, and `.iv-drawer-panel` so overrides cascade properly when portaled to `document.body`. All default colors derive from global `--iv-*` tokens and automatically flip under `.dark`.

| Token                         | Default                             | Purpose                                |
| ----------------------------- | ----------------------------------- | -------------------------------------- |
| `--iv-drawer-width-xs..xl`    | `18rem` – `52rem`                   | Width presets for horizontal drawers.  |
| `--iv-drawer-width-full`      | `100vw`                             | Full-width horizontal drawer.          |
| `--iv-drawer-height-xs..xl`   | `14rem` – `46rem`                   | Height presets for vertical drawers.   |
| `--iv-drawer-height-full`     | `100vh`                             | Full-height vertical drawer.           |
| `--iv-drawer-bg`              | `var(--iv-color-surface)`           | Panel surface background.              |
| `--iv-drawer-fg`              | `var(--iv-color-foreground)`        | Primary text color.                    |
| `--iv-drawer-border`          | `var(--iv-color-border-outer)`      | Outer edge border color.               |
| `--iv-drawer-divider`         | `var(--iv-color-border-subtle)`     | Header/footer separator border.        |
| `--iv-drawer-shadow`          | `var(--iv-shadow-overlay)`          | Elevation shadow.                      |
| `--iv-drawer-radius`          | `var(--iv-radius-xl)`               | Corner radius for inner/floating edges.|
| `--iv-drawer-floating-offset` | `var(--iv-space-3)`                 | Inset margin for `variant="floating"`. |
| `--iv-drawer-backdrop-blur`   | `0px`                               | Optional backdrop blur (e.g. `4px`).   |
| `--iv-drawer-header-padding`  | `var(--iv-space-4) var(--iv-space-5)` | Header padding.                      |
| `--iv-drawer-body-padding`    | `var(--iv-space-4) var(--iv-space-5)` | Body padding (`0` in `flush` variant). |
| `--iv-drawer-footer-padding`  | `var(--iv-space-3) var(--iv-space-5)` | Footer padding.                      |
| `--iv-drawer-enter-duration`  | `320ms`                             | Slide-in duration.                     |
| `--iv-drawer-leave-duration`  | `240ms`                             | Slide-out duration (match `closeDuration`). |
| `--iv-drawer-enter-ease`      | `cubic-bezier(0.32, 0.72, 0, 1)`    | Modern decelerating enter curve.       |
| `--iv-drawer-leave-ease`      | `cubic-bezier(0.4, 0, 1, 1)`        | Crisp exit curve.                      |

---

## Accessibility & UX Best Practices

- **ARIA semantics:** Uses `role="dialog"` with `aria-modal` automatically coupled to `backdrop()`. Always provide an explicit `ariaLabel` when omitting `<iv-drawer-title>`.
- **Focus lifecycle:** Focuses the panel on open and restores focus to the trigger element on close (via `<iv-overlay>`).
- **Reduced motion:** Honors `@media (prefers-reduced-motion: reduce)` by disabling slide/fade animations and setting close teardown to `0ms`.
- **Safe areas:** Applies `env(safe-area-inset-*)` padding on docked viewport edges for notched mobile devices.
- **Scroll containment:** Internal body scrolling uses `overscroll-behavior: contain` while keeping header and footer pinned.

---

## AI Agent Quick Guide

When generating or updating code that uses `<iv-drawer>`:

1. **Always barrel-import:** `import { IV_DRAWER_COMPONENTS } from '@invoria/ui';` — never deep-import `modules/ui/src/drawer/...`.
2. **Prefer composition:** Use `<iv-drawer-header>`, `<iv-drawer-title>`, `<iv-drawer-description>`, `<iv-drawer-body>`, and `<iv-drawer-footer>` rather than ad-hoc heading/padding divs.
3. **Never hardcode colors:** Override `--iv-drawer-*` CSS custom properties or use semantic tokens (`bg-surface`, `text-foreground`, `border-border`) so light/dark mode remains intact.
4. **Sync animation duration:** If you override `--iv-drawer-leave-duration`, pass the matching millisecond value to `[closeDuration]`.
5. **External templates only:** Place consumer markup in sibling `.component.html` files (no inline `template:` in production components).
6. **Use `closable` for blocking workflows:** Set `[closable]="false"` instead of only toggling `closeOnEscape`/`closeOnBackdropClick`.
