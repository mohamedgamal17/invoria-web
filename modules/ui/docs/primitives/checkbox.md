# Checkbox (`<iv-checkbox>`)

- **Class:** `IvCheckboxComponent`
- **Selector:** `iv-checkbox`
- **Import:** `import { IvCheckboxComponent } from '@invoria/ui';`
- **Source:** [`checkbox.component.ts`](../../src/forms/checkbox/checkbox.component.ts)

A token-driven checkbox primitive supporting `checked` / `checkedChange`, `indeterminate`, `label`, `description`, `labelPosition`, `size`, `required`, `disabled`, and `ControlValueAccessor` for Reactive Forms.

---

## Examples

### Basic & Two-Way Binding

```html
<iv-checkbox
  [(checked)]="acceptedTerms"
  label="Accept terms and conditions"
  description="You agree to our Terms of Service and Privacy Policy."
  [required]="true"
/>
```

### Indeterminate & Label Position

```html
<iv-checkbox
  [(checked)]="allSelected"
  [(indeterminate)]="partiallySelected"
  label="Select all items"
  labelPosition="start"
  size="lg"
/>
```

---

## Shared API Reference

Extends [`IvBaseInteractiveComponent`](../shared-api.md#2-ivbaseinteractivecomponent) and implements `ControlValueAccessor`:

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`.
- **Inherited outputs:** `click`, `mouseenter`, `mouseleave`, `focus`, `blur`, `focusin`, `focusout`, `keydown`, `keyup`.

---

## Component API

### Models (Two-Way Bindable)

| Name            | Type      | Default | Description                                                               |
| --------------- | --------- | ------- | ------------------------------------------------------------------------- |
| `checked`       | `boolean` | `false` | Checked state. Supports `[(checked)]` and `(checkedChange)`.            |
| `indeterminate` | `boolean` | `false` | Indeterminate visual state (`aria-checked="mixed"`); cleared on toggle.   |

### Inputs

| Name            | Type                      | Default | Description                                                        |
| --------------- | ------------------------- | ------- | ------------------------------------------------------------------ |
| `label`         | `string`                  | `''`    | Primary checkbox label text.                                       |
| `description`   | `string`                  | `''`    | Secondary helper description rendered below the label.             |
| `required`      | `boolean`                 | `false` | Marks the control required (`aria-required` + `*` indicator).      |
| `size`          | `IvSize`                  | `'md'`  | Box and typography scale (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`). |
| `labelPosition` | `IvCheckboxLabelPosition` | `'end'` | Label placement relative to checkbox: `'start' \| 'end'`.          |
| `name`          | `string \| null`          | `null`  | Native `name` attribute on the inner `<input type="checkbox">`.    |
| `valid`         | `boolean \| null`         | `null`  | Visual validation state (`false` applies invalid border styling).  |

### Outputs

| Name            | Payload   | Description                                           |
| --------------- | --------- | ----------------------------------------------------- |
| `checkedChange` | `boolean` | Emits the new checked state when toggled by the user. |
| `indeterminateChange` | `boolean` | Emits when `indeterminate` changes (e.g. cleared on click). |

---

## Styling & Accessibility

- Scoped tokens live in [`checkbox.tokens.scss`](../../src/forms/checkbox/checkbox.tokens.scss).
- Uses a native `<input type="checkbox">` for keyboard (`Space`), focus-visible ring, `aria-checked`, `aria-required`, and `aria-describedby` support.
