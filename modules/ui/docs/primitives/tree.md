# Tree (`<iv-tree>`)

- **Class:** `IvTreeComponent`
- **Selector:** `iv-tree`
- **Import:** `import { IvTreeComponent, IvTreeItemComponent } from '@invoria/ui';`
- **Source:** [`tree.component.ts`](../../src/tree/tree/tree.component.ts)

A vertical hierarchical container for nested [`<iv-tree-item>`](./tree-item.md) nodes, with configurable spacing, shared item visual variant, and optional hierarchy connector lines.

---

## Examples

### Nested Tree with Dashed Connectors

```html
<iv-tree gap="xs" variant="pill" connectorAppearance="dashed" ariaLabel="File explorer">
  <iv-tree-item label="Inventory" [expanded]="true">
    <iv-tree-item label="Products" [active]="true" />
    <iv-tree-item label="Categories" badge="12" />
  </iv-tree-item>
  <iv-tree-item label="Sales">
    <iv-tree-item label="Orders" />
    <iv-tree-item label="Invoices" />
  </iv-tree-item>
</iv-tree>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`. (`ariaLabel` is bound to `role="tree"`.)

---

## Component API

### Inputs

| Name                  | Type                        | Default  | Description                                                                                     |
| --------------------- | --------------------------- | -------- | ----------------------------------------------------------------------------------------------- |
| `gap`                 | `IvTreeGap`                 | `'sm'`   | Vertical spacing between items: `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`.               |
| `variant`             | `IvListItemVariant \| null` | `null`   | Default visual style inherited by child `iv-tree-item`s (`'default' \| 'pill' \| 'underline'`). |
| `connectorAppearance` | `IvTreeConnectorAppearance` | `'none'` | Line style linking nested levels: `'none' \| 'solid' \| 'dashed' \| 'dotted'`.                  |

### Content Projection Slots

| Slot                       | Description                            |
| -------------------------- | -------------------------------------- |
| Default (`<ng-content />`) | Projected root `<iv-tree-item>` nodes. |

### Exported Types

`IvTreeGap`, `IvTreeConnectorAppearance`.

---

## Styling & Accessibility

- Scoped tokens live in [`tree.tokens.scss`](../../src/tree/tree/tree.tokens.scss) (`--iv-tree-gap-*`).
- Renders `<div role="tree">` and provides spacing, connector appearance, and default item variant to nested `IvTreeItemComponent` nodes.
