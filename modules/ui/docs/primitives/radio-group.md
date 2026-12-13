# Radio Group & Option (`<iv-radio-group>`, `<iv-radio-option>`)

- **Classes:** `IvRadioGroupComponent`, `IvRadioOptionComponent`
- **Selectors:** `iv-radio-group`, `iv-radio-option`
- **Import:** `import { IvRadioGroupComponent, IvRadioOptionComponent } from '@invoria/ui';`
- **Source:** [`radio-group.component.ts`](../../src/forms/radio-group/radio-group.component.ts), [`radio-option.component.ts`](../../src/forms/radio-group/radio-option/radio-option.component.ts)

A compound radio group primitive that coordinates child `<iv-radio-option>` items with shared `name`, `orientation`, `size`, `disabled`, `required`, two-way `value` binding, and `ControlValueAccessor`.

---

## Examples

### Vertical & Horizontal Radio Groups

```html
<iv-radio-group
  label="Delivery Method"
  [(value)]="deliveryMethod"
  orientation="vertical"
  [required]="true"
>
  <iv-radio-option value="standard" label="Standard" description="3-5 business days" />
  <iv-radio-option value="express" label="Express" description="1-2 business days" />
</iv-radio-group>
```

---

## Shared API Reference

Both `IvRadioGroupComponent` and `IvRadioOptionComponent` extend [`IvBaseInteractiveComponent`](../shared-api.md#2-ivbaseinteractivecomponent). `IvRadioGroupComponent` implements `ControlValueAccessor`.

---

## `IvRadioGroupComponent` API

### Models

| Name    | Type             | Default | Description                                                             |
| ------- | ---------------- | ------- | ----------------------------------------------------------------------- |
| `value` | `TValue \| null` | `null`  | Selected option value. Supports `[(value)]`, `(valueChange)`, and CVA.  |

### Inputs

| Name          | Type                 | Default      | Description                                                    |
| ------------- | -------------------- | ------------ | -------------------------------------------------------------- |
| `orientation` | `IvRadioOrientation` | `'vertical'` | Layout direction of options: `'vertical' \| 'horizontal'`.     |
| `required`    | `boolean`            | `false`      | Marks the group required (`aria-required` + `*` on label).     |
| `size`        | `IvSize`             | `'md'`       | Default option scale (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`). |
| `name`        | `string \| null`     | `null`       | Shared native `name` for radio inputs (auto-generated if null).|
| `label`       | `string`             | `''`         | Optional group heading label.                                  |
| `valid`       | `boolean \| null`    | `null`       | Visual validation state (`false` applies invalid styling).     |

---

## `IvRadioOptionComponent` API

### Inputs

| Name            | Type                   | Default  | Description                                                 |
| --------------- | ---------------------- | -------- | ----------------------------------------------------------- |
| `value`         | `TValue` (required)    | —        | Option value compared against the parent group's `value`.   |
| `label`         | `string`               | `''`     | Option label text.                                          |
| `description`   | `string`               | `''`     | Secondary helper description rendered below the label.      |
| `size`          | `IvSize \| null`       | `null`   | Optional per-option size override (defaults to group size). |
| `labelPosition` | `IvRadioLabelPosition` | `'end'`  | Label placement relative to radio circle: `'start' \| 'end'`.|

---

## Styling & Accessibility

- Scoped tokens live in [`radio-group.tokens.scss`](../../src/forms/radio-group/radio-group.tokens.scss).
- Renders `role="radiogroup"` with `aria-orientation`, `aria-required`, and `aria-disabled`, and uses native `<input type="radio">` elements for arrow-key navigation.
