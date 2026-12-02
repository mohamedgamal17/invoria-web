# KPI Card (`<app-kpi-card>`)

- **Class:** `KpiCardComponent` (`KpiTone`)
- **Selector:** `app-kpi-card`
- **Import:** `import { KpiCardComponent } from '@invoria/ui';`
- **Source:** [`kpi-card.component.ts`](../../src/ui/kpi-card/kpi-card.component.ts)

A headline metric tile used on the dashboard and report pages. Automatically formats numeric values with `formatNumber`, displays an optional Lucide icon with semantic tone colors, and switches to a PrimeNG skeleton while `loading` is `true`.

---

## Examples

```typescript
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TrendingUp } from 'lucide-angular';
import { KpiCardComponent } from '@invoria/ui';

@Component({
  selector: 'app-sales-summary',
  standalone: true,
  imports: [KpiCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-kpi-card
      title="Total Orders"
      [value]="1420"
      hint="Last 30 days"
      tone="success"
      [icon]="trendIcon"
      [loading]="false"
    />
  `,
})
export class SalesSummaryComponent {
  readonly trendIcon = TrendingUp;
}
```

---

## Component API

> Standalone PrimeNG-backed composite component (does not inherit from `IvBase*` directives).

### Inputs

| Name       | Type                              | Default     | Description                                                                  |
| ---------- | --------------------------------- | ----------- | ---------------------------------------------------------------------------- |
| `title`    | `string` **(required)**           | —           | Uppercase metric label.                                                      |
| `value`    | `string \| number` **(required)** | —           | Displayed metric (`number` values auto-format via `formatNumber`).           |
| `hint`     | `string`                          | `''`        | Optional helper caption below the value.                                     |
| `tone`     | `KpiTone`                         | `'primary'` | Semantic icon badge tone: `'primary' \| 'success' \| 'warning' \| 'danger'`. |
| `loading`  | `boolean`                         | `false`     | Displays skeleton bars instead of `value` and `hint`.                        |
| `icon`     | `LucideIconData \| null`          | `null`      | Optional Lucide icon rendered in the top-right badge.                        |
| `iconSize` | `number`                          | `28`        | Lucide icon size in pixels.                                                  |

### Content Projection Slots

| Slot                       | Description                                                |
| -------------------------- | ---------------------------------------------------------- |
| Default (`<ng-content />`) | Optional extra footer/detail content below the metric row. |
