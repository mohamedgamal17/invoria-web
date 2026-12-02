# Number Input (`<iv-number-input>`)

- **Class:** `IvNumberInputComponent`
- **Selector:** `iv-number-input`
- **Import:** `import { IvNumberInputComponent } from '@invoria/ui';`
- **Source:** [`number-input.component.ts`](../../src/forms/inputs/number-input/number-input.component.ts)

A numeric input primitive supporting `decimal` and `integer` modes, `min`/`max` clamping on blur, `ArrowUp`/`ArrowDown` stepping by `step`, prefix/suffix units, validation states, and Reactive Forms (`ControlValueAccessor`).

---

## Examples

### Currency / Decimal Input with Suffix

```html
<iv-number-input
  [(value)]="discountAmount"
  mode="decimal"
  [min]="0"
  [max]="100"
  [step]="0.5"
  suffix="%"
  placeholder="0.00"
  [clearable]="true"
/>
```

### Integer Quantity Input in a Reactive Form

```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IvLabelComponent, IvNumberInputComponent } from '@invoria/ui';

@Component({
  selector: 'app-quantity-field',
  standalone: true,
  imports: [ReactiveFormsModule, IvLabelComponent, IvNumberInputComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form [formGroup]="orderLineForm">
      <iv-label htmlFor="item-qty" text="Quantity" [required]="true" />
      <iv-number-input
        domId="item-qty"
        mode="integer"
        [min]="1"
        [step]="1"
        formControlName="quantity"
        suffix="pcs"
      />
    </form>
  `,
})
export class QuantityFieldComponent {
  private readonly formBuilder = inject(FormBuilder);

  readonly orderLineForm = this.formBuilder.group({
    quantity: [1, [Validators.required, Validators.min(1)]],
  });
}
```

---

## Shared API Reference

Extends [`IvBaseInputDirective<number | null>`](../shared-api.md#4-ivbaseinputdirectivetvalue) (which extends `IvBaseFormControl<number | null>` → `IvBaseInteractiveComponent` → `IvBaseComponent`):

- **Inherited model:** `value` (`number | null`, default `null`).
- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`, `size`, `placeholder`, `readonly`, `valid`, `icon`, `iconPos`, `clearable`, `loadingPos`, `prefix`, `suffix`, `name`, `autocomplete`.
- **Inherited outputs:** `cleared`, `nativeInput`, `nativeChange`, plus `focus` and `blur` wired on the inner `<input>`.

---

## Component API

### Inputs

| Name   | Type                | Default     | Description                                                                                                                |
| ------ | ------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------- |
| `min`  | `number \| null`    | `null`      | Minimum allowed value. Clamped on blur and arrow stepping; blocks `-` if `min >= 0`.                                       |
| `max`  | `number \| null`    | `null`      | Maximum allowed value. Clamped on blur and arrow stepping.                                                                 |
| `step` | `number \| null`    | `null`      | Increment/decrement step for `ArrowUp` / `ArrowDown` keys (defaults to `1` when `null`).                                   |
| `mode` | `IvNumberInputMode` | `'decimal'` | `'decimal'` allows decimal points (`inputmode="decimal"`); `'integer'` truncates to whole numbers (`inputmode="numeric"`). |

### Exported Types

`IvNumberInputMode`, `IvInputSize`, `IvInputIconPosition`.

---

## Styling & Accessibility

- Scoped tokens live in [`input.tokens.scss`](../../src/forms/inputs/base/input.tokens.scss).
- Renders `<input type="text" role="spinbutton">` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-invalid`, and `aria-busy`.
- Intermediate typing states like `'-'` or `'.'` are preserved while typing and normalized to `null` or clamped on blur.
