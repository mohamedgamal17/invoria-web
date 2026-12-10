# Report Period Filter Panel (`<app-report-period-filter-panel>`)

- **Class:** `ReportPeriodFilterPanelComponent`
- **Selector:** `app-report-period-filter-panel`
- **Import:** `import { ReportPeriodFilterPanelComponent } from '@invoria/ui';`
- **Source:** [`report-period-filter-panel.component.ts`](../../src/ui/report-period-filter-panel/report-period-filter-panel.component.ts)

A filter card with a period aggregation dropdown (`REPORT_SERIES_PERIOD_OPTIONS` from `@invoria/utils`) and a **Clear filters** button, shared by metrics and report pages.

---

## Examples

```html
<app-report-period-filter-panel
  [period]="selectedPeriod()"
  [loading]="isLoading()"
  (filtersChange)="onPeriodFiltersChange($event)"
  (clearFilters)="onClearFilters()"
/>
```

---

## Component API

> Standalone `<iv-label>`, `<iv-select>`, `<iv-button>`, and `<app-surface-card>` composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name      | Type           | Default                  | Description                                                    |
| --------- | -------------- | ------------------------ | -------------------------------------------------------------- |
| `period`  | `ReportPeriod` | `ReportPeriod.Daily`     | Active aggregation period (`Daily`, `Monthly`, `Yearly`).      |
| `loading` | `boolean`      | `false`                  | Disables the dropdown and clear button while loading.          |
| `inputId` | `string`       | `'report-period-filter'` | `id` / `for` attribute linking `<iv-label>` and `<iv-select>`. |

### Outputs

| Name            | Payload               | Description                                              |
| --------------- | --------------------- | -------------------------------------------------------- |
| `filtersChange` | `ReportPeriodFilters` | Emits `{ period: ReportPeriod }` when selection changes. |
| `clearFilters`  | `void`                | Emits when the user clicks **Clear filters**.            |
