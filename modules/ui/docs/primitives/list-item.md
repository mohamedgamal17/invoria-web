# List Item (`<iv-list-item>`)

- **Class:** `IvListItemComponent`
- **Selector:** `iv-list-item`
- **Import:** `import { IvListItemComponent } from '@invoria/ui';`
- **Source:** [`list-item.component.ts`](../../src/list/list-item/list-item.component.ts)

An interactive list row/tab primitive used inside [`<iv-list>`](./list.md) (or standalone). Supports a Lucide icon, text label or custom projected content, a badge, active/disabled states, and `default` / `pill` / `underline` variants.

---

## Examples

### Icon, Label & Badge

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Bell, User } from 'lucide-angular';
import { IvListComponent, IvListItemComponent } from '@invoria/ui';

@Component({
  selector: 'app-account-list',
  standalone: true,
  imports: [IvListComponent, IvListItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-list variant="pill" gap="xs">
      <iv-list-item
        [icon]="userIcon"
        label="Account"
        [active]="selectedItem() === 'account'"
        (click)="selectedItem.set('account')"
      />
      <iv-list-item
        [icon]="bellIcon"
        label="Notifications"
        [badge]="5"
        [active]="selectedItem() === 'notifications'"
        (click)="selectedItem.set('notifications')"
      />
    </iv-list>
  `,
})
export class AccountListComponent {
  readonly userIcon = User;
  readonly bellIcon = Bell;
  readonly selectedItem = signal('account');
}
```

### Custom Content Projection

```html
<iv-list-item (click)="openCustomRow()">
  <div class="flex flex-col text-left">
    <span class="font-medium">Warehouse A</span>
    <span class="text-xs opacity-75">Cairo Main Hub</span>
  </div>
</iv-list-item>
```

---

## Shared API Reference

Extends [`IvBaseInteractiveComponent`](../shared-api.md#2-ivbaseinteractivecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`.
- **Wired DOM outputs:** The inner `<button>` binds `click`, `focus`, and `blur` (suppressed `click` when `disabled()` is `true`).

---

## Component API

### Inputs

| Name      | Type                                       | Default | Description                                                                      |
| --------- | ------------------------------------------ | ------- | -------------------------------------------------------------------------------- |
| `label`   | `string`                                   | `''`    | Primary text label (can be combined with or replaced by `<ng-content />`).       |
| `icon`    | `IvIcon \| null`                           | `null`  | Optional Lucide icon rendered before the label (`LIST_ITEM_ICON_SIZE` = `16px`). |
| `active`  | `boolean`                                  | `false` | Marks the item as active (`aria-current="page"`).                                |
| `badge`   | `IvListBadge` (`string \| number \| null`) | `null`  | Optional trailing pill badge (hidden when `null`, `undefined`, or `''`).         |
| `variant` | `IvListItemVariant \| null`                | `null`  | Overrides parent `<iv-list>` variant (`'default' \| 'pill' \| 'underline'`).     |

### Content Projection Slots

| Slot                       | Description                                                   |
| -------------------------- | ------------------------------------------------------------- |
| Default (`<ng-content />`) | Custom body content rendered inside the button after `label`. |

### Exported Constants & Types

`LIST_ITEM_ICON_SIZE` (`16`), `IvListItemVariant`, `IvListBadge`.

---

## Styling & Accessibility

- Scoped tokens live in [`list-item.tokens.scss`](../../src/list/list-item/list-item.tokens.scss) (`--iv-list-divider-*`, `--iv-list-item-min-height`, `--iv-list-item-py`).
- Host element sets `role="listitem"`; inner button sets `aria-current="page"` when `active` is `true`.
