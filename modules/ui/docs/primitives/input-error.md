# Input Error (`<iv-input-error>`)

- **Class:** `IvInputErrorComponent`
- **Selector:** `iv-input-error`
- **Import:** `import { IvInputErrorComponent } from '@invoria/ui';`
- **Source:** [`input-error.component.ts`](../../src/forms/input-error/input-error.component.ts)

A lightweight inline validation error message for form fields. Renders compact danger-colored text directly beneath a control without alert box styling (no border, background, or card padding).

---

## Examples

### Basic Inline Field Error

```html
<div class="flex flex-col gap-1.5">
  <iv-label htmlFor="quantity-input" [required]="true" size="sm">
    <iv-label-text>Quantity</iv-label-text>
  </iv-label>
  <iv-number-input domId="quantity-input" formControlName="quantity" [valid]="false" />
  <iv-input-error domId="quantity-error">Quantity must be at least 1.</iv-input-error>
</div>
```

### With Optional Icon

```html
<iv-input-error [showIcon]="true">Price must be greater than zero.</iv-input-error>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`.

---

## Component API

### Inputs

| Name       | Type      | Default | Description                                                        |
| ---------- | --------- | ------- | ------------------------------------------------------------------ |
| `size`     | `IvSize`  | `'xs'`  | Typography and icon size (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`). |
| `showIcon` | `boolean` | `false` | Displays a leading `CircleAlert` Lucide icon when `true`.          |

### Content Projection Slots

| Slot                       | Description                               |
| -------------------------- | ----------------------------------------- |
| Default (`<ng-content />`) | Validation error message text or content. |

---

## Styling & Accessibility

- Scoped tokens live in [`input-error.tokens.scss`](../../src/forms/input-error/input-error.tokens.scss) (`--iv-input-error-color`, `--iv-input-error-font-*`, `--iv-input-error-gap-*`).
- Renders with `role="alert"` and `aria-live="polite"`.
- Pass `domId` to pair with a control's `aria-describedby` attribute when needed.
