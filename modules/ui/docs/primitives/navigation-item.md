# Navigation Item (`<iv-navigation-item>`)

- **Class:** `IvNavigationItemComponent`
- **Selector:** `iv-navigation-item`
- **Import:** `import { IvNavigationItemComponent } from '@invoria/ui';`
- **Source:** [`navigation-item.component.ts`](../../src/navigation-menu/navigation-item/navigation-item.component.ts)

A smart navigation link or action item used inside [`<iv-navigation-menu>`](./navigation-menu.md) (or standalone). Automatically renders as an Angular `routerLink` `<a>`, external `href` `<a>`, or `<button>`, and adapts submenus between inline collapsible lists (vertical), anchored dropdowns (horizontal), and flyout panels (collapsed sidebar rail).

---

## Examples

### RouterLink Item with Badge & Nested Children

```html
<iv-navigation-menu orientation="vertical" variant="pill">
  <iv-navigation-item label="Orders" [icon]="ordersIcon" routerLink="/orders" [badge]="12">
    <iv-navigation-item
      label="Pending"
      routerLink="/orders"
      [queryParams]="{ status: 'pending' }"
    />
    <iv-navigation-item
      label="Completed"
      routerLink="/orders"
      [queryParams]="{ status: 'completed' }"
    />
  </iv-navigation-item>

  <iv-navigation-item label="Docs" href="https://example.com" target="_blank" />
</iv-navigation-menu>
```

### Custom Label Slot (`[ivNavigationItemLabel]`)

```html
<iv-navigation-item (itemSelect)="openHelp()">
  <span ivNavigationItemLabel>Help &amp; Support</span>
</iv-navigation-item>
```

---

## Shared API Reference

Extends [`IvBaseInteractiveComponent`](../shared-api.md#2-ivbaseinteractivecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`.
- **Wired DOM outputs:** The inner `<a>` or `<button>` binds `click`, `focus`, `blur`, and `keydown` (suppressed `click`/`keydown` when `isDisabled()` is `true`).

---

## Component API

### Models (Two-Way Bindable)

| Name       | Type      | Default | Description                                         |
| ---------- | --------- | ------- | --------------------------------------------------- |
| `expanded` | `boolean` | `false` | Controls inline submenu expansion in vertical mode. |

### Inputs

| Name                      | Type                                             | Default                    | Description                                                                                       |
| ------------------------- | ------------------------------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------- |
| `id`                      | `string`                                         | `''`                       | Optional explicit identifier (used by accordion mode).                                            |
| `label`                   | `string`                                         | `''`                       | Visible item label (or tooltip/monogram text in collapsed sidebar rail).                          |
| `icon`                    | `IvIcon \| null`                                 | `null`                     | Optional Lucide icon (`NAVIGATION_ITEM_ICON_SIZE` = `16px`).                                      |
| `badge`                   | `IvNavigationBadge` (`string \| number \| null`) | `null`                     | Optional trailing badge.                                                                          |
| `active`                  | `boolean`                                        | `false`                    | Explicit active state (combined automatically with `routerLinkActive`).                           |
| `variant`                 | `IvNavigationItemVariant \| null`                | `null`                     | Overrides parent menu variant (`'default' \| 'pill' \| 'underline'`).                             |
| `routerLink`              | `string \| readonly unknown[] \| null`           | `null`                     | Angular Router link target (renders an `<a>` with `routerLinkActive`).                            |
| `routerLinkActiveOptions` | `IsActiveMatchOptions`                           | `{ paths: 'subset', ... }` | Matching options passed to `routerLinkActive`.                                                    |
| `queryParams`             | `Params \| null`                                 | `null`                     | Query parameters for `routerLink`.                                                                |
| `fragment`                | `string \| undefined`                            | `undefined`                | URL fragment for `routerLink`.                                                                    |
| `href`                    | `string \| null`                                 | `null`                     | External URL target (renders a standard `<a>` when `routerLink` is absent).                       |
| `target`                  | `string \| null`                                 | `null`                     | Link `target` attribute (e.g. `'_blank'`).                                                        |
| `rel`                     | `string \| null`                                 | `null`                     | Link `rel` attribute (defaults to `'noopener noreferrer'` when `target === '_blank'`).            |
| `expandable`              | `boolean`                                        | `false`                    | Forces submenu indicator even if children are loaded lazily.                                      |
| `activeAncestor`          | `boolean`                                        | `false`                    | Marks parent item as having an active descendant.                                                 |
| `depth`                   | `number \| null`                                 | `null`                     | Explicit nesting depth (otherwise auto-computed from parent items).                               |
| `dropdownPlacement`       | `IvOverlayAnchoredPlacement \| null`             | `null`                     | Overrides overlay submenu placement (`'bottom-start'` or `'right-start'`/`'left-start'` in rail). |

### Outputs

| Name             | Payload      | Description                                              |
| ---------------- | ------------ | -------------------------------------------------------- |
| `expandedChange` | `boolean`    | Emits when inline expansion state changes.               |
| `itemSelect`     | `MouseEvent` | Emits when an actionable link or leaf button is clicked. |

### Content Projection Slots

| Slot Selector              | Description                                  |
| -------------------------- | -------------------------------------------- |
| `[ivNavigationItemLabel]`  | Custom label markup inside the control.      |
| Default (`<ng-content />`) | Nested `<iv-navigation-item>` submenu items. |

---

## Styling & Accessibility

- Scoped tokens live in [`navigation-item.tokens.scss`](../../src/navigation-menu/navigation-item/navigation-item.tokens.scss) (`--iv-nav-item-indent`, `--iv-nav-item-min-height`, `--iv-nav-item-py`, `--iv-nav-item-px`).
- When an item has both a `routerLink`/`href` and child items, a dedicated split chevron button toggles the submenu independently from navigating.
- Automatically sets `aria-current="page"`, `aria-expanded`, `aria-haspopup="menu"`, and PrimeNG `pTooltip` in collapsed rail mode.
