# Divider (`<iv-divider>`)

- **Class:** `IvDividerComponent`
- **Selector:** `iv-divider`
- **Import:** `import { IvDividerComponent } from '@invoria/ui';`
- **Source:** [`divider.component.ts`](../../src/divider/divider.component.ts)

Horizontal or vertical separator primitive with solid or dashed strokes and optional inline label alignment.

---

## Examples

```html
<iv-divider />
<iv-divider variant="dashed" label="Line Items" align="start" />
<iv-divider orientation="vertical" />
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent).

---

## Component API

### Inputs

| Name          | Type                         | Default        | Description                                  |
| ------------- | ---------------------------- | -------------- | -------------------------------------------- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Separator axis (`aria-orientation`).         |
| `variant`     | `'solid' \| 'dashed'`        | `'solid'`      | Line stroke style.                           |
| `align`       | `'start' \| 'center' \| 'end'` | `'center'`   | Label position along horizontal dividers.    |
| `label`       | `string`                     | `''`           | Optional divider label (or `<ng-content />`). |

### Exported Types

`IvDividerOrientation`, `IvDividerVariant`, `IvDividerAlign`.
