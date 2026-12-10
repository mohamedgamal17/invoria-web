# Status Steps (`<app-status-steps>`)

- **Class:** `StatusStepsComponent`
- **Selector:** `app-status-steps`
- **Import:** `import { StatusStepsComponent, type StatusStep } from '@invoria/ui';`
- **Source:** [`status-steps.component.ts`](../../src/ui/status-steps/status-steps.component.ts)

A horizontal multi-step progress timeline used for order, purchase order, and return workflows. Renders completed steps with checkmarks, highlights the active step (optionally pulsing or marked `danger`), and displays an optional status caption below.

---

## Examples

```typescript
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatusStepsComponent, type StatusStep } from '@invoria/ui';

@Component({
  selector: 'app-order-timeline',
  standalone: true,
  imports: [StatusStepsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-status-steps
      [steps]="orderSteps"
      [activeIndex]="1"
      [pulse]="true"
      caption="Awaiting warehouse fulfillment"
    />
  `,
})
export class OrderTimelineComponent {
  readonly orderSteps: StatusStep[] = [
    { label: 'Created', icon: 'pi pi-file' },
    { label: 'Processing', icon: 'pi pi-cog' },
    { label: 'Completed', icon: 'pi pi-check-circle' },
  ];
}
```

---

## Component API

> Standalone composite component using Lucide icons (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name          | Type                          | Default | Description                                                                                                       |
| ------------- | ----------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------- |
| `steps`       | `StatusStep[]` **(required)** | —       | Ordered step definitions (`label`, Lucide `IvIcon` or legacy `'pi pi-*'` `icon`, optional `severity?: 'danger'`). |
| `activeIndex` | `number` **(required)**       | —       | Zero-based index of the current step (earlier steps show a check icon).                                           |
| `caption`     | `string`                      | `''`    | Optional descriptive status text centered below the timeline.                                                     |
| `pulse`       | `boolean`                     | `false` | Animates the active step ring while an action is in progress.                                                     |

### Exported Types

`StatusStep` (`{ label: string; icon: IvIcon | string; severity?: 'danger' }`).
