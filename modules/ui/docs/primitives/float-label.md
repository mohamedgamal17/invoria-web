# Float Label (`<iv-float-label>`)

- **Class:** `IvFloatLabelComponent`
- **Selector:** `iv-float-label`
- **Import:** `import { IvFloatLabelComponent } from '@invoria/ui';`
- **Source:** [`float-label.component.ts`](../../src/forms/float-label/float-label.component.ts)

A wrapper container that animates a form label above or inside an input or select when focused or filled. Works with both `<iv-label>` and native `<label>` elements, and wraps `<iv-text-input>`, `<iv-number-input>`, `<iv-select>`, or native `<input>`/`<textarea>`/`<select>`.

---

## Examples

### Floating Variants (`over`, `on`, `in`)

```html
<!-- Floats above the field border -->
<iv-float-label variant="over">
  <iv-text-input domId="full-name" [(value)]="fullName" />
  <iv-label htmlFor="full-name" text="Full Name" />
</iv-float-label>

<!-- Sits directly on the top border -->
<iv-float-label variant="on">
  <iv-number-input domId="unit-price" [(value)]="unitPrice" />
  <iv-label htmlFor="unit-price" text="Unit Price" />
</iv-float-label>

<!-- Floats inside the top padding of the field -->
<iv-float-label variant="in">
  <iv-select domId="country" [options]="countries" [(value)]="selectedCountry" />
  <iv-label htmlFor="country" text="Country" />
</iv-float-label>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`.

---

## Component API

### Inputs

| Name      | Type                  | Default  | Description                                                                                    |
| --------- | --------------------- | -------- | ---------------------------------------------------------------------------------------------- |
| `variant` | `IvFloatLabelVariant` | `'over'` | Floating position style: `'in'` (inside field), `'on'` (on border), or `'over'` (above field). |

### Content Projection Slots

| Slot                       | Description                                                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Default (`<ng-content />`) | Place the form control (`iv-text-input`, `iv-number-input`, `iv-select`, or native control) followed by `<iv-label>` or `<label>`. |

### Exported Types

`IvFloatLabelVariant`.

---

## Styling & Accessibility

- Scoped tokens live in [`float-label.tokens.scss`](../../src/forms/float-label/float-label.tokens.scss) (`--iv-float-label-color`, `--iv-float-label-focus-color`, `--iv-float-label-active-color`, `--iv-float-label-on-active-bg`).
- Automatically detects filled state from inner `<input>`, `<textarea>`, `<select>`, and `[data-iv-filled]` controls (such as `<iv-select>`).
- Avoid setting a visible `placeholder` simultaneously when using `in` or `over` unless intended, as placeholders can overlap the unfloated label.
