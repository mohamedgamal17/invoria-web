# Breadcrumb (`<iv-breadcrumb>`)

- **Class:** `IvBreadcrumbComponent`
- **Selector:** `iv-breadcrumb`
- **Import:** `import { IvBreadcrumbComponent, type IvBreadcrumbItem } from '@invoria/ui';`
- **Source:** [`breadcrumb.component.ts`](../../src/breadcrumb/breadcrumb.component.ts)

Semantic `<nav aria-label="Breadcrumb"><ol>` hierarchy trail supporting `RouterLink` navigation, optional `home` root item, configurable separator (`chevron` or `slash`), middle-item collapsing via `maxItems`, and custom `#item` / `#separator` templates.

---

## Examples

```html
<iv-breadcrumb
  [home]="{ label: 'Home', routerLink: ['/'], icon: homeIcon }"
  [items]="[{ label: 'Orders', routerLink: ['/orders'] }, { label: 'ORD-1042' }]"
  separator="chevron"
/>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent).

---

## Component API

| Name         | Type                                | Default     | Description                                                   |
| ------------ | ----------------------------------- | ----------- | ------------------------------------------------------------- |
| `items`      | `readonly IvBreadcrumbItem[]`       | `[]`        | Ordered breadcrumb trail items.                               |
| `home`       | `IvBreadcrumbItem \| null`          | `null`      | Optional root item prepended before `items`.                  |
| `separator`  | `'chevron' \| 'slash'`              | `'chevron'` | Separator style between breadcrumb entries.                   |
| `maxItems`   | `number \| null`                    | `null`      | Collapses middle items into an expandable ellipsis when exceeded. |

- **Outputs:** `itemClick` (`IvBreadcrumbItem`)
- **Templates:** `#item` (`{ $implicit, index, isLast }`), `#separator`.
- **Exported Types:** `IvBreadcrumbItem`, `IvBreadcrumbSeparator`, `IvBreadcrumbItemTemplateContext`.
