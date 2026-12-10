# Stepper (`<iv-stepper>`)

- **Classes:** `IvStepperComponent`, `IvStepComponent`, `IvStepPanelComponent`
- **Selectors:** `iv-stepper`, `iv-step`, `iv-step-panel`
- **Import:** `import { IvStepperComponent, IvStepComponent, IvStepPanelComponent } from '@invoria/ui';`
- **Source:** [`stepper.component.ts`](../../src/stepper/stepper/stepper.component.ts)

Interactive multi-step wizard container coordinating `<iv-step>` headers and `<iv-step-panel>` contents with optional `linear` progression and horizontal/vertical orientation.

---

## Examples

```html
<iv-stepper [(activeStep)]="activeStep" [linear]="true">
  <iv-step [value]="1" label="Details" />
  <iv-step [value]="2" label="Items" />
  <iv-step-panel [value]="1">
    <ng-template #content let-activateStep="activateStep">
      <iv-button text="Next" (click)="activateStep(2)" />
    </ng-template>
  </iv-step-panel>
  <iv-step-panel [value]="2">Items body</iv-step-panel>
</iv-stepper>
```

---

## Component API

### `IvStepperComponent` (extends `IvBaseComponent`)

| Name          | Type                        | Default        | Description                                        |
| ------------- | --------------------------- | -------------- | -------------------------------------------------- |
| `activeStep`  | `string \| number`          | `1`            | Active step identifier (`[(activeStep)]`).         |
| `linear`      | `boolean`                   | `false`        | Prevents clicking headers ahead of `activeStep`.   |
| `orientation` | `'horizontal' \| 'vertical'`| `'horizontal'` | Step header layout axis.                           |

### `IvStepComponent` (extends `IvBaseInteractiveComponent`)

- `value` (required), `label`, `description`, `icon`, `state` (`'pending' | 'active' | 'complete' | 'error' | null`).

### `IvStepPanelComponent` (extends `IvBaseComponent`)

- `value` (required), optional `<ng-template #content let-activateStep="activateStep">`.
