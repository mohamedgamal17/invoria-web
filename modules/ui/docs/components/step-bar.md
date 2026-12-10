# Step Bar (`<iv-step-bar>`)

- **Class:** `IvStepBarComponent`
- **Selector:** `iv-step-bar`
- **Import:** `import { IvStepBarComponent, type IvStepBarItem } from '@invoria/ui';`
- **Source:** [`step-bar.component.ts`](../../src/stepper/step-bar/step-bar.component.ts)

Compact horizontal milestone / status step indicator supporting `complete`, `active` (with optional `pulse`), `pending`, and `error` states, plus optional `clickable` step navigation.

---

## Examples

```html
<iv-step-bar
  [steps]="steps()"
  [activeIndex]="activeIndex()"
  [pulse]="isProcessing()"
  caption="Allocating stock..."
/>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent).

---

## Component API

| Name          | Type                       | Default | Description                                        |
| ------------- | -------------------------- | ------- | -------------------------------------------------- |
| `steps`       | `readonly IvStepBarItem[]` | —       | Ordered milestone definitions (`label`, `icon?`, `state?`). |
| `activeIndex` | `number`                   | `0`     | Zero-based index of the current active step.       |
| `pulse`       | `boolean`                  | `false` | Animates a pulse ring around the active step node. |
| `caption`     | `string`                   | `''`    | Optional helper text below the step track.         |
| `clickable`   | `boolean`                  | `false` | Enables clicking step nodes to emit `stepClick`.   |

- **Outputs:** `stepClick` (`{ step: IvStepBarItem; index: number }`).
