# Navigation Menu (`<iv-navigation-menu>`)

- **Class:** `IvNavigationMenuComponent`
- **Selector:** `iv-navigation-menu`
- **Import:** `import { IvNavigationMenuComponent, IvNavigationItemComponent, type IvNavigationItem } from '@invoria/ui';`
- **Source:** [`navigation-menu.component.ts`](../../src/navigation-menu/navigation-menu/navigation-menu.component.ts)

A full-featured navigation container for vertical sidebars, horizontal top navbars, accordion menus, and responsive mobile drawers/popovers. Supports both data-driven `[items]` and declarative `<iv-navigation-item>` projection, and integrates automatically with [`<iv-sidebar>`](./sidebar.md) via `IV_SIDEBAR_CONTEXT`.

---

## Examples

### Data-Driven Vertical Sidebar Navigation

```typescript
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Home, Package, ShoppingCart, Users } from 'lucide-angular';
import { IvNavigationMenuComponent, type IvNavigationItem } from '@invoria/ui';

@Component({
  selector: 'app-main-nav',
  standalone: true,
  imports: [IvNavigationMenuComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-navigation-menu
      [items]="navItems"
      orientation="vertical"
      variant="pill"
      [accordion]="true"
      ariaLabel="Main Navigation"
    />
  `,
})
export class MainNavComponent {
  readonly navItems: IvNavigationItem[] = [
    { label: 'Dashboard', icon: Home, routerLink: '/dashboard' },
    {
      label: 'Operations',
      isGroup: true,
      items: [
        { label: 'Orders', icon: ShoppingCart, routerLink: '/orders', badge: 4 },
        {
          label: 'Catalog',
          icon: Package,
          items: [
            { label: 'Products', routerLink: '/products' },
            { label: 'Returns', routerLink: '/returns' },
          ],
        },
      ],
    },
    { label: 'Customers', icon: Users, routerLink: '/customers' },
  ];
}
```

### Horizontal Responsive Navbar (Mobile Drawer)

```html
<iv-navigation-menu
  [items]="topNavItems"
  orientation="horizontal"
  variant="underline"
  submenuTrigger="hover"
  responsiveMode="drawer"
  responsiveBreakpoint="(max-width: 768px)"
  mobileDrawerPosition="left"
/>
```

### Declarative Projection

```html
<iv-navigation-menu orientation="vertical" variant="default">
  <iv-navigation-item label="Home" routerLink="/home" />
  <iv-navigation-item label="Reports">
    <iv-navigation-item label="Sales" routerLink="/reports/sales" />
    <iv-navigation-item label="Profit" routerLink="/reports/profit" />
  </iv-navigation-item>
</iv-navigation-menu>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel` (**overridden default: `'Navigation'`**), `domId`.

---

## Component API

### Models (Two-Way Bindable)

| Name         | Type      | Default | Description                                                                                 |
| ------------ | --------- | ------- | ------------------------------------------------------------------------------------------- |
| `collapsed`  | `boolean` | `false` | Forces icon-only collapsed rail mode (also inherits collapse from ancestor `<iv-sidebar>`). |
| `mobileOpen` | `boolean` | `false` | Controls open state of the responsive mobile drawer/popover.                                |

### Inputs

| Name                    | Type                                                            | Default                    | Description                                                                   |
| ----------------------- | --------------------------------------------------------------- | -------------------------- | ----------------------------------------------------------------------------- |
| `items`                 | `readonly IvNavigationItem[]`                                   | `[]`                       | Data-driven navigation tree (falls back to `<ng-content />` when empty).      |
| `orientation`           | `IvNavigationOrientation`                                       | `'vertical'`               | Layout direction: `'vertical' \| 'horizontal'`.                               |
| `gap`                   | `IvNavigationGap`                                               | `'xs'`                     | Spacing between root items: `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`. |
| `variant`               | `IvNavigationItemVariant`                                       | `'default'`                | Shared style for child items: `'default' \| 'pill' \| 'underline'`.           |
| `accordion`             | `boolean`                                                       | `false`                    | Expanding one root submenu automatically collapses other open root submenus.  |
| `submenuTrigger`        | `IvNavigationSubmenuTrigger`                                    | `'click'`                  | How horizontal root submenus open: `'click' \| 'hover'`.                      |
| `closeOnSelect`         | `boolean`                                                       | `true`                     | Automatically closes mobile drawer/popover after selecting an item.           |
| `responsiveMode`        | `IvNavigationResponsiveMode`                                    | `'none'`                   | Compact viewport behavior: `'none' \| 'popover' \| 'drawer' \| 'vertical'`.   |
| `responsiveBreakpoint`  | `string`                                                        | `'(max-width: 768px)'`     | CSS media query activating `responsiveMode`.                                  |
| `mobileDrawerPosition`  | `IvNavigationDrawerPosition`                                    | `'left'`                   | Drawer slide side when `responsiveMode === 'drawer'`: `'left' \| 'right'`.    |
| `mobileTriggerLabel`    | `string`                                                        | `'Menu'`                   | Label shown on the default compact toggle button.                             |
| `mobileMenuAriaLabel`   | `string`                                                        | `'Toggle navigation menu'` | `aria-label` for the default compact toggle button.                           |
| `itemTemplate`          | `TemplateRef<IvNavigationItemTemplateContext> \| null`          | `null`                     | Programmatic alternative to `#navigationItem` template.                       |
| `groupTemplate`         | `TemplateRef<IvNavigationGroupTemplateContext> \| null`         | `null`                     | Programmatic alternative to `#navigationGroup` template.                      |
| `mobileTriggerTemplate` | `TemplateRef<IvNavigationMobileTriggerTemplateContext> \| null` | `null`                     | Programmatic alternative to `#mobileTrigger` template.                        |

### Outputs

| Name               | Payload                       | Description                                                                 |
| ------------------ | ----------------------------- | --------------------------------------------------------------------------- |
| `itemSelect`       | `IvNavigationItemSelectEvent` | Emits `{ item, index, originalEvent }` when a data-driven item is selected. |
| `mobileOpenChange` | `boolean`                     | Emits when the mobile drawer/popover opens or closes.                       |

### Content Slots & Templates

| Slot / Template            | Context                             | Description                                                        |
| -------------------------- | ----------------------------------- | ------------------------------------------------------------------ |
| Default (`<ng-content />`) | —                                   | Declarative `<iv-navigation-item>` children when `items` is empty. |
| `#navigationItem`          | `{ $implicit: item, index, depth }` | Custom renderer for leaf/branch items.                             |
| `#navigationGroup`         | `{ $implicit: item, index }`        | Custom renderer for group headers (`item.isGroup`).                |
| `#mobileTrigger`           | `{ $implicit: open, toggle }`       | Custom compact menu trigger button.                                |

### Public Methods

| Method           | Description                        |
| ---------------- | ---------------------------------- |
| `openMobile()`   | Opens the mobile drawer/popover.   |
| `closeMobile()`  | Closes the mobile drawer/popover.  |
| `toggleMobile()` | Toggles the mobile drawer/popover. |

### Exported Symbols & Types

`IV_NAVIGATION_MENU_CONTEXT`, `NAVIGATION_ITEM_ICON_SIZE`, `IvNavigationMenuContext`, `IvNavigationItem`, `IvNavigationOrientation`, `IvNavigationGap`, `IvNavigationItemVariant`, `IvNavigationSubmenuTrigger`, `IvNavigationResponsiveMode`, `IvNavigationDrawerPosition`, `IvNavigationBadge`, `IvNavigationItemSelectEvent`, `IvNavigationItemTemplateContext`, `IvNavigationGroupTemplateContext`, `IvNavigationMobileTriggerTemplateContext`.

---

## Styling & Accessibility

- Scoped tokens live in [`navigation-menu.tokens.scss`](../../src/navigation-menu/navigation-menu/navigation-menu.tokens.scss) (`--iv-nav-menu-gap-*`).
- Wraps menu links inside semantic `<nav [attr.aria-label]="ariaLabel()">`.
