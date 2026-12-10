# Alert (`<iv-alert>`)

- **Class:** `IvAlertComponent`
- **Selector:** `iv-alert`
- **Import:** `import { IvAlertComponent } from '@invoria/ui';`
- **Source:** [`alert.component.ts`](../../src/alert/alert.component.ts)

Inline feedback and validation banner primitive supporting semantic severities, variants, optional title, projected actions slot (`[ivAlertActions]`), and dismiss button.

---

## Examples

```html
<iv-alert severity="danger" title="Validation Error" message="Price must be greater than zero." />

<iv-alert severity="warning" variant="outlined" title="Connection Issue" [closable]="true">
  Unable to reach warehouse sync.
  <div ivAlertActions>
    <iv-button text="Retry" size="xs" variant="secondary" />
  </div>
</iv-alert>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`.

---

## Component API

### Inputs

| Name             | Type                                                 | Default           | Description                                                |
| ---------------- | ---------------------------------------------------- | ----------------- | ---------------------------------------------------------- |
| `severity`       | `'info' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'info'`    | Semantic tone (`warning`/`danger` use `role="alert"`).     |
| `variant`        | `'subtle' \| 'outlined' \| 'solid'`                  | `'subtle'`        | Visual surface style.                                      |
| `title`          | `string`                                             | `''`              | Optional bold heading text.                                |
| `message`        | `string`                                             | `''`              | Body text (falls back to `<ng-content />`).                |
| `icon`           | `IvIcon \| null`                                     | `null`            | Custom Lucide icon (defaults to severity icon).            |
| `showIcon`       | `boolean`                                            | `true`            | Controls leading icon visibility.                          |
| `closable`       | `boolean`                                            | `false`           | Displays a dismiss button.                                 |
| `closeAriaLabel` | `string`                                             | `'Dismiss alert'` | Accessible label for the close button.                     |

### Outputs

| Name     | Payload | Description                               |
| -------- | ------- | ----------------------------------------- |
| `closed` | `void`  | Emits when the close button is clicked.   |

### Exported Types

`IvAlertSeverity`, `IvAlertVariant`.
