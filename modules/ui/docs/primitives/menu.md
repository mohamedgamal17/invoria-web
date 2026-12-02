# Menu (`<iv-menu>`)

- **Class:** `IvMenuComponent`
- **Selector:** `iv-menu`
- **Import:** `import { IvMenuComponent, type IvMenuItem } from '@invoria/ui';`
- **Source:** [`menu.component.ts`](../../src/menu/menu.component.ts)

An anchored popup menu composing [`<iv-overlay-panel>`](./overlay-panel.md) and [`<iv-list>`](./list.md) / [`<iv-list-item>`](./list-item.md). Can render either a data-driven `IvMenuItem[]` array (supporting groups, separators, icons, badges, and command callbacks) or directly projected `<iv-list-item>` elements.

---

## Examples

### Data-Driven Action Menu

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Copy, Pencil, Trash2 } from 'lucide-angular';
import { IvButtonComponent, IvMenuComponent, type IvMenuItem } from '@invoria/ui';

@Component({
  selector: 'app-row-actions',
  standalone: true,
  imports: [IvButtonComponent, IvMenuComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-button
      #triggerButton
      variant="secondary"
      appearance="outline"
      text="Actions"
      (click)="menuOpen.set(!menuOpen())"
    />

    <iv-menu
      [(open)]="menuOpen"
      [anchor]="triggerButton"
      [items]="menuItems"
      (itemSelect)="onActionSelect($event.item)"
    />
  `,
})
export class RowActionsComponent {
  readonly menuOpen = signal(false);

  readonly menuItems: IvMenuItem[] = [
    { id: 'edit', label: 'Edit', icon: Pencil },
    { id: 'duplicate', label: 'Duplicate', icon: Copy },
    { separator: true, label: '' },
    { id: 'delete', label: 'Delete', icon: Trash2, command: () => console.log('Deleted') },
  ];

  onActionSelect(item: IvMenuItem): void {
    console.log('Selected:', item.id);
  }
}
```

### Imperative `toggle($event)` with Projected Items

```html
<iv-button #moreTrigger text="More" (click)="actionsMenu.toggle($event.currentTarget)" />

<iv-menu #actionsMenu>
  <iv-list-item label="Export CSV" (click)="exportCsv(); actionsMenu.hide()" />
  <iv-list-item label="Print" (click)="printView(); actionsMenu.hide()" />
</iv-menu>
```

---

## Shared API Reference

Extends [`IvBaseOverlayComponent<IvOverlayCloseReason>`](../shared-api.md#5-ivbaseoverlaycomponenttclosereason):

- **Inherited inputs:** `styleClass`, `ariaLabel` (**overridden default: `'Menu'`**), `domId`, `disabled`, `loading`, `closeOnEscape`, `closeOnOutsideClick`, `closeOnBackdropClick`.
- **Inherited outputs:** `opened` and `closed` forwarded from the inner `<iv-overlay-panel>` (`IvOverlayCloseReason`).

---

## Component API

### Models (Two-Way Bindable)

| Name   | Type      | Default | Description               |
| ------ | --------- | ------- | ------------------------- |
| `open` | `boolean` | `false` | Controls menu visibility. |

### Inputs

| Name               | Type                                              | Default          | Description                                                       |
| ------------------ | ------------------------------------------------- | ---------------- | ----------------------------------------------------------------- |
| `items`            | `readonly IvMenuItem[]`                           | `[]`             | Data-driven menu items (if empty, `<ng-content />` is rendered).  |
| `anchor`           | `IvOverlayPanelAnchor \| null \| undefined`       | `null`           | Anchor element (`HTMLElement` or `ElementRef<HTMLElement>`).      |
| `placement`        | `IvOverlayPanelPlacement`                         | `'bottom-start'` | Preferred menu placement relative to `anchor`.                    |
| `offset`           | `IvOverlayPanelOffset`                            | `6`              | Pixel offset from `anchor`.                                       |
| `matchAnchorWidth` | `boolean`                                         | `false`          | Matches menu width to the anchor width.                           |
| `closeOnSelect`    | `boolean`                                         | `true`           | Automatically closes the menu when a data-driven item is clicked. |
| `variant`          | `IvMenuVariant` (`IvListItemVariant`)             | `'default'`      | List item style (`'default' \| 'pill' \| 'underline'`).           |
| `divide`           | `boolean`                                         | `false`          | Draws dividers between items.                                     |
| `itemTemplate`     | `TemplateRef<IvMenuItemTemplateContext> \| null`  | `null`           | Programmatic alternative to `#menuItem` template.                 |
| `groupTemplate`    | `TemplateRef<IvMenuGroupTemplateContext> \| null` | `null`           | Programmatic alternative to `#menuGroup` template.                |

### Outputs

| Name         | Payload                 | Description                                                         |
| ------------ | ----------------------- | ------------------------------------------------------------------- |
| `itemSelect` | `IvMenuItemSelectEvent` | Emits `{ item, index, originalEvent }` when a data item is clicked. |

### Content Slots & Templates

| Slot / Template            | Context                      | Description                                                |
| -------------------------- | ---------------------------- | ---------------------------------------------------------- |
| Default (`<ng-content />`) | —                            | Projected `<iv-list-item>` elements when `items` is empty. |
| `#menuItem`                | `{ $implicit: item, index }` | Custom renderer for each leaf `IvMenuItem`.                |
| `#menuGroup`               | `{ $implicit: item, index }` | Custom renderer for group headers (`item.items` array).    |

### Public Methods

| Method                  | Description                                               |
| ----------------------- | --------------------------------------------------------- |
| `show(targetAnchor?)`   | Opens the menu (optionally updating the anchor).          |
| `hide()`                | Closes the menu.                                          |
| `toggle(targetAnchor?)` | Toggles menu visibility (optionally updating the anchor). |

### Exported Types

`IvMenuItem`, `IvMenuVariant`, `IvMenuItemSelectEvent`, `IvMenuItemTemplateContext`, `IvMenuGroupTemplateContext`.

---

## Styling & Accessibility

- Scoped tokens live in [`menu.tokens.scss`](../../src/menu/menu.tokens.scss) (`--iv-menu-min-width`, `--iv-menu-max-width`, `--iv-menu-padding`, `--iv-menu-separator-my`).
- Group headers use `role="group"` with `aria-label`; separators use `role="separator"`.
