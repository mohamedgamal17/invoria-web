# Tabs (`<iv-tabs>`)

- **Classes:** `IvTabsComponent`, `IvTabListComponent`, `IvTabComponent`, `IvTabPanelComponent`
- **Selectors:** `iv-tabs`, `iv-tab-list`, `iv-tab`, `iv-tab-panel`
- **Import:** `import { IvTabsComponent, IvTabListComponent, IvTabComponent, IvTabPanelComponent } from '@invoria/ui';`
- **Source:** [`tabs.component.ts`](../../src/tabs/tabs/tabs.component.ts)

Accessible WAI-ARIA `tablist` / `tab` / `tabpanel` compound component supporting two-way `[(value)]` binding, `[lazy]` panel mounting, `[keepAlive]`, visual variants (`underline`, `pills`, `enclosed`), icons, badges, and keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).

---

## Examples

```html
<iv-tabs [(value)]="activeTab" [lazy]="true">
  <iv-tab-list>
    <iv-tab value="summary">Summary</iv-tab>
    <iv-tab value="items" [badge]="4">Line Items</iv-tab>
  </iv-tab-list>
  <iv-tab-panel value="summary">Summary content</iv-tab-panel>
  <iv-tab-panel value="items">
    <ng-template #content>Lazy-mounted line items</ng-template>
  </iv-tab-panel>
</iv-tabs>
```

---

## Component API

### `IvTabsComponent` (extends `IvBaseComponent`)

| Name        | Type                                  | Default       | Description                                               |
| ----------- | ------------------------------------- | ------------- | --------------------------------------------------------- |
| `value`     | `string \| number \| null`            | `null`        | Active tab value (two-way bindable via `[(value)]`).      |
| `lazy`      | `boolean`                             | `false`       | Mounts `<iv-tab-panel>` only after first activation.      |
| `keepAlive` | `boolean`                             | `true`        | Retains mounted lazy panels when switching tabs.          |
| `variant`   | `'underline' \| 'pills' \| 'enclosed'`| `'underline'` | Visual style of the tab strip.                            |
| `size`      | `'sm' \| 'md' \| 'lg'`                | `'md'`        | Tab button padding and font size scale.                   |
| `fullWidth` | `boolean`                             | `false`       | Stretches tabs evenly across the full list width.         |

### `IvTabComponent` (extends `IvBaseInteractiveComponent`)

- `value` (required `string | number`), `icon` (`IvIcon | null`), `badge` (`string | number | null`), inherited `disabled`.

### `IvTabPanelComponent` (extends `IvBaseComponent`)

- `value` (required `string | number`), optional `<ng-template #content>` for deferred instantiation.

### Exported Types

`IvTabValue`, `IvTabsVariant`, `IvTabsSize`, `IvTabsContext`, `IV_TABS_CONTEXT`.
