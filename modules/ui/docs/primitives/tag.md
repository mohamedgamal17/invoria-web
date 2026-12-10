# Tag (`<iv-tag>`)

- **Class:** `IvTagComponent`
- **Selector:** `iv-tag`
- **Import:** `import { IvTagComponent } from '@invoria/ui';`
- **Source:** [`tag.component.ts`](../../src/tag/tag.component.ts)

Semantic tag and status badge primitive supporting `tone`, `variant`, `size`, `rounded`, optional dot/icon indicator, and `removable` dismissal.

---

## Examples

```html
<iv-tag value="Completed" tone="success" variant="subtle" [dot]="true" />
<iv-tag value="Urgent" tone="danger" variant="solid" rounded="pill" />
<iv-tag value="Filter: Active" tone="primary" [removable]="true" (removed)="clearFilter()" />
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`.

---

## Component API

### Inputs

| Name              | Type                                                                       | Default        | Description                                            |
| ----------------- | -------------------------------------------------------------------------- | -------------- | ------------------------------------------------------ |
| `value`           | `string`                                                                   | `''`           | Tag label text (falls back to `<ng-content />`).       |
| `tone`            | `'neutral' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'`   | `'neutral'`    | Semantic color tone.                                   |
| `variant`         | `'subtle' \| 'solid' \| 'outline'`                                         | `'subtle'`     | Surface fill and border style.                         |
| `size`            | `'xs' \| 'sm' \| 'md'`                                                     | `'sm'`         | Tag height, padding, and font scale.                   |
| `rounded`         | `'md' \| 'pill'`                                                           | `'md'`         | Border radius style.                                   |
| `dot`             | `boolean`                                                                  | `false`        | Renders a leading colored status dot.                  |
| `icon`            | `IvIcon \| null`                                                           | `null`         | Optional Lucide icon rendered before the label.        |
| `removable`       | `boolean`                                                                  | `false`        | Renders a remove (`X`) button inside the tag.          |
| `removeAriaLabel` | `string`                                                                   | `'Remove tag'` | Accessible label for the remove button.                |

### Outputs

| Name      | Payload | Description                                        |
| --------- | ------- | -------------------------------------------------- |
| `removed` | `void`  | Fires when the user clicks the tag remove button.  |

### Exported Types

`IvTagTone`, `IvTagVariant`, `IvTagSize`, `IvTagRounded`, `IV_TAG_ICON_SIZES`.
