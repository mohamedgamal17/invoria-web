# Chart Card (`<app-chart-card>`)

- **Class:** `ChartCardComponent`
- **Selector:** `app-chart-card`
- **Import:** `import { ChartCardComponent } from '@invoria/ui';`
- **Source:** [`chart-card.component.ts`](../../src/ui/chart-card/chart-card.component.ts)

The canonical `ngx-echarts` container across Invoria Web. Renders a card header with title, optional subtitle, optional period selector (`Daily`/`Monthly`/`Yearly`), loading skeleton, and either the passed `EChartsCoreOption` or a theme-aware empty-axis placeholder (`emptyOptions`) when `options` is `null`.

> Never use raw `<div echarts>` or `primeng/chart` directly in feature pages; always wrap charts in `<app-chart-card>`.

---

## Examples

```html
<app-chart-card
  title="Sales Revenue"
  subtitle="Gross revenue over time"
  [options]="revenueChartOptions()"
  [loading]="isLoading()"
  [showPeriodSelector]="true"
  [selectedPeriod]="period()"
  emptyText="No sales recorded in this period"
  placeholderYKind="currency"
  (periodChange)="onPeriodChange($event)"
/>
```

---

## Component API

> Standalone `<iv-card>` + ECharts composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name                 | Type                        | Default                        | Description                                                        |
| -------------------- | --------------------------- | ------------------------------ | ------------------------------------------------------------------ |
| `title`              | `string` **(required)**     | —                              | Card heading.                                                      |
| `subtitle`           | `string`                    | `''`                           | Optional muted subtitle below `title`.                             |
| `options`            | `EChartsCoreOption \| null` | `null`                         | Computed ECharts option; falls back to `emptyOptions` when `null`. |
| `loading`            | `boolean`                   | `false`                        | Renders a token-driven shimmer skeleton and pulsing dot.           |
| `heightClass`        | `string`                    | `'h-72'`                       | Tailwind height class applied to the chart container.              |
| `showPeriodSelector` | `boolean`                   | `false`                        | Displays the `<iv-button>` segmented period switcher in header.    |
| `selectedPeriod`     | `ReportPeriod \| null`      | `null`                         | Active period for the selector and placeholder X-axis labels.      |
| `periodOptions`      | `ReportPeriodOption[]`      | `REPORT_SERIES_PERIOD_OPTIONS` | Options rendered in the period switcher.                           |
| `emptyText`          | `string`                    | `''`                           | Centered overlay text inside the empty placeholder chart.          |
| `placeholderCount`   | `number`                    | `14`                           | Number of X-axis placeholder ticks when `options` is `null`.       |
| `placeholderYMax`    | `number \| null`            | `null`                         | Explicit Y-axis max for the empty placeholder chart.               |
| `placeholderYKind`   | `PlaceholderYKind \| null`  | `null`                         | Semantic Y-axis scale hint (`currency` → 100, `count` → 10).       |
| `placeholderXLabels` | `string[] \| null`          | `null`                         | Custom X-axis labels overriding `selectedPeriod`-derived labels.   |

### Outputs

| Name           | Payload        | Description                                                      |
| -------------- | -------------- | ---------------------------------------------------------------- |
| `periodChange` | `ReportPeriod` | Emits when the user chooses a period in the header button group. |

### Content Projection Slots

| Slot                       | Description                                                 |
| -------------------------- | ----------------------------------------------------------- |
| Default (`<ng-content />`) | Extra header controls rendered next to the period selector. |
