# Tree Item (`<iv-tree-item>`)

- **Class:** `IvTreeItemComponent`
- **Selector:** `iv-tree-item`
- **Import:** `import { IvTreeItemComponent } from '@invoria/ui';`
- **Source:** [`tree-item.component.ts`](../../src/tree/tree-item/tree-item.component.ts)

A recursive tree node primitive used inside [`<iv-tree>`](./tree.md). Supports expand/collapse toggles, automatic depth indentation, icons, badges, active/disabled states, and automatic tooltip + flyout [`iv-overlay-panel`](./overlay-panel.md) rendering when placed inside a collapsed [`<iv-sidebar>`](./sidebar.md).

---

## Examples

### Recursive Tree with Two-Way Expanded State

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Folder, Package } from 'lucide-angular';
import { IvTreeComponent, IvTreeItemComponent } from '@invoria/ui';

@Component({
  selector: 'app-catalog-tree',
  standalone: true,
  imports: [IvTreeComponent, IvTreeItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-tree connectorAppearance="solid" variant="default">
      <iv-tree-item [icon]="folderIcon" label="Catalog" [(expanded)]="catalogOpen">
        <iv-tree-item
          [icon]="packageIcon"
          label="All Products"
          badge="48"
          [active]="selectedKey() === 'products'"
          (click)="selectedKey.set('products')"
        />
        <iv-tree-item label="Archived" [disabled]="true" />
      </iv-tree-item>
    </iv-tree>
  `,
})
export class CatalogTreeComponent {
  readonly folderIcon = Folder;
  readonly packageIcon = Package;
  readonly catalogOpen = signal(true);
  readonly selectedKey = signal('products');
}
```

### Custom Label Slot

```html
<iv-tree-item [expanded]="true">
  <span ivTreeItemLabel class="font-semibold">Custom Label Content</span>
  <iv-tree-item label="Child Item" />
</iv-tree-item>
```

---

## Shared API Reference

Extends [`IvBaseInteractiveComponent`](../shared-api.md#2-ivbaseinteractivecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`.
- **Wired DOM outputs:** The item content button binds `click`, `focus`, and `blur` (suppressed `click` when `disabled()` is `true`).

---

## Component API

### Models (Two-Way Bindable)

| Name       | Type      | Default | Description                                       |
| ---------- | --------- | ------- | ------------------------------------------------- |
| `expanded` | `boolean` | `false` | Controls whether nested child items are expanded. |

### Inputs

| Name         | Type                        | Default | Description                                                                                                      |
| ------------ | --------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------- |
| `label`      | `string`                    | `''`    | Item text label (falls back to `[ivTreeItemLabel]` slot if omitted).                                             |
| `icon`       | `IvIcon \| null`            | `null`  | Optional Lucide icon (`TREE_ITEM_ICON_SIZE` = `16px`; shows first-letter monogram in collapsed rail if omitted). |
| `active`     | `boolean`                   | `false` | Marks this node as active (`aria-current="page"`).                                                               |
| `badge`      | `IvTreeItemBadge`           | `null`  | Optional trailing badge (`string \| number \| null`).                                                            |
| `expandable` | `boolean`                   | `false` | Forces the expand chevron even before child items are projected (useful for lazy loading).                       |
| `variant`    | `IvTreeItemVariant \| null` | `null`  | Overrides parent `<iv-tree>` variant (`'default' \| 'pill' \| 'underline'`).                                     |

### Outputs

| Name             | Payload   | Description                                                                     |
| ---------------- | --------- | ------------------------------------------------------------------------------- |
| `expandedChange` | `boolean` | Emits when the user toggles expansion (`true` = expanded, `false` = collapsed). |

### Content Projection Slots

| Slot Selector              | Description                                 |
| -------------------------- | ------------------------------------------- |
| `[ivTreeItemLabel]`        | Custom label content inside the row button. |
| Default (`<ng-content />`) | Nested `<iv-tree-item>` children.           |

### Exported Constants & Types

`TREE_ITEM_ICON_SIZE` (`16`), `IvTreeItemVariant`, `IvTreeItemBadge`.

---

## Styling & Accessibility

- Scoped tokens live in [`tree-item.tokens.scss`](../../src/tree/tree-item/tree-item.tokens.scss) (`--iv-tree-indent`, `--iv-tree-item-min-height`).
- Inside a collapsed [`<iv-sidebar>`](./sidebar.md), root items show a tooltip on hover and open children inside an anchored flyout [`<iv-overlay-panel>`](./overlay-panel.md) positioned on the opposite side of the sidebar.
