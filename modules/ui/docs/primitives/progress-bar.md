# Progress Bar (`<iv-progress-bar>`)

- **Class:** `IvProgressBarComponent`
- **Selector:** `iv-progress-bar`
- **Import:** `import { IvProgressBarComponent } from '@invoria/ui';`
- **Source:** [`progress-bar.component.ts`](../../src/progress-bar/progress-bar.component.ts)

Accessible `role="progressbar"` indicator supporting determinate percentages and indeterminate loading animations.

---

## Examples

```html
<iv-progress-bar [value]="75" tone="success" [showValue]="true" />
<iv-progress-bar [indeterminate]="true" ariaLabel="Syncing data" />
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent).

---

## Component API

### Inputs

| Name            | Type                                           | Default     | Description                                       |
| --------------- | ---------------------------------------------- | ----------- | ------------------------------------------------- |
| `value`         | `number`                                       | `0`         | Current progress value (clamped `0..max`).        |
| `max`           | `number`                                       | `100`       | Maximum value for percentage calculation.         |
| `tone`          | `'primary' \| 'success' \| 'warning' \| 'danger'` | `'primary'` | Fill bar color tone.                           |
| `size`          | `'xs' \| 'sm' \| 'md'`                         | `'sm'`      | Track height scale.                               |
| `indeterminate` | `boolean`                                      | `false`     | Displays animated indeterminate progress bar.     |
| `showValue`     | `boolean`                                      | `false`     | Shows rounded percentage text beside the track.   |

### Exported Types

`IvProgressBarTone`, `IvProgressBarSize`.
