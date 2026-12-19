# Tooltip (`[ivTooltip]`)

- **Directive:** `IvTooltipDirective`
- **Selector:** `[ivTooltip]`
- **Import:** `import { IvTooltipDirective } from '@invoria/ui';`
- **Source:** [`tooltip.directive.ts`](../../src/tooltip/tooltip.directive.ts)

Anchored portal tooltip directive backed by [`<iv-overlay>`](./overlay.md) (`layer="tooltip"`, `interactive=false`, `restoreFocus=false`, `unstyled=true`, `closeOnOutsideClick=false`) and `createOverlayDelayController`. Appears on pointer hover or keyboard focus (`focusin`), flips automatically at viewport edges, and dismisses on `Escape`.

---

## Examples

```html
<iv-button text="Save" ivTooltip="Save all pending changes" tooltipPosition="top" />
<span ivTooltip="Copy customer identifier" tooltipPosition="right" [tooltipShowDelay]="0"
  >CUST-401</span
>
```

---

## Directive API

### Inputs

| Name               | Type                                     | Default | Description                                                 |
| ------------------ | ---------------------------------------- | ------- | ----------------------------------------------------------- |
| `ivTooltip`        | `string`                                 | `''`    | Tooltip text content (empty/whitespace disables display).   |
| `tooltipPosition`  | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Preferred side relative to the host element.                |
| `tooltipDisabled`  | `boolean`                                | `false` | Disables showing the tooltip.                               |
| `tooltipShowDelay` | `number`                                 | `200`   | Delay in milliseconds before opening on hover/focus.        |
| `tooltipHideDelay` | `number`                                 | `80`    | Delay in milliseconds before closing on pointer leave/blur. |

### Exported Types

`IvTooltipPosition`, `IvTooltipComponent`.
