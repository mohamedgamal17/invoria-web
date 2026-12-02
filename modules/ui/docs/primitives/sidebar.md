# Sidebar (`<iv-sidebar>`)

- **Class:** `IvSidebarComponent`
- **Selector:** `iv-sidebar`
- **Import:** `import { IvSidebarComponent, IvSidebarSectionComponent } from '@invoria/ui';`
- **Source:** [`sidebar.component.ts`](../../src/sidebar/sidebar/sidebar.component.ts)

A responsive application sidebar container supporting `expanded`, `collapsed` (icon rail), `overlay` (mobile drawer with backdrop), and `auto` modes, plus header/body/footer slots. Exposes `IV_SIDEBAR_CONTEXT` so nested [`<iv-sidebar-section>`](./sidebar-section.md), [`<iv-navigation-menu>`](./navigation-menu.md), and [`<iv-tree-item>`](./tree-item.md) components adapt automatically when collapsed.

---

## Examples

### Responsive App Sidebar with Header, Sections & Footer

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-angular';
import {
  IvButtonComponent,
  IvNavigationMenuComponent,
  IvSidebarComponent,
  IvSidebarSectionComponent,
  type IvNavigationItem,
} from '@invoria/ui';

@Component({
  selector: 'app-shell-sidebar',
  standalone: true,
  imports: [
    IvSidebarComponent,
    IvSidebarSectionComponent,
    IvNavigationMenuComponent,
    IvButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-sidebar mode="auto" appearance="default" [(collapsed)]="isCollapsed">
      <div ivSidebarHeader class="flex items-center justify-between">
        @if (!isCollapsed()) {
          <span class="font-bold">Invoria</span>
        }
        <iv-button
          appearance="ghost"
          variant="secondary"
          [icon]="isCollapsed() ? expandIcon : collapseIcon"
          ariaLabel="Toggle sidebar"
          (click)="isCollapsed.set(!isCollapsed())"
        />
      </div>

      <iv-sidebar-section label="Workspace">
        <iv-navigation-menu [items]="navItems" variant="pill" />
      </iv-sidebar-section>

      <div ivSidebarFooter>
        <small>v1.0</small>
      </div>
    </iv-sidebar>
  `,
})
export class ShellSidebarComponent {
  readonly isCollapsed = signal(false);
  readonly collapseIcon = PanelLeftClose;
  readonly expandIcon = PanelLeftOpen;
  readonly navItems: IvNavigationItem[] = [];
}
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel` (**overridden default: `'Sidebar navigation'`**), `domId`.

---

## Component API

### Models (Two-Way Bindable)

| Name        | Type      | Default | Description                                             |
| ----------- | --------- | ------- | ------------------------------------------------------- |
| `collapsed` | `boolean` | `false` | Controls collapsed rail state (and overlay visibility). |

### Inputs

| Name             | Type                  | Default     | Description                                                                                                     |
| ---------------- | --------------------- | ----------- | --------------------------------------------------------------------------------------------------------------- |
| `mode`           | `IvSidebarMode`       | `'auto'`    | `'expanded'`, `'collapsed'`, `'overlay'`, or `'auto'` (expanded >1024px, collapsed 769–1024px, overlay ≤768px). |
| `appearance`     | `IvSidebarAppearance` | `'default'` | Visual surface: `'default' \| 'inset' \| 'floating' \| 'transparent'`.                                          |
| `position`       | `IvSidebarPosition`   | `'start'`   | Side of the viewport: `'start' \| 'end'`.                                                                       |
| `width`          | `string`              | `'260px'`   | CSS width when expanded (`--iv-sidebar-width`).                                                                 |
| `collapsedWidth` | `string`              | `'64px'`    | CSS width when collapsed (`--iv-sidebar-collapsed-width`).                                                      |

### Outputs

| Name              | Payload   | Description                                                     |
| ----------------- | --------- | --------------------------------------------------------------- |
| `collapsedChange` | `boolean` | Emits when `toggleCollapsed()` or backdrop click changes state. |

### Content Projection Slots

| Slot Selector              | Description                                                   |
| -------------------------- | ------------------------------------------------------------- |
| `[ivSidebarHeader]`        | Sticky top area (logo, collapse toggle).                      |
| Default (`<ng-content />`) | Scrollable sidebar body (`iv-sidebar-section`, menus, trees). |
| `[ivSidebarFooter]`        | Sticky bottom area (user profile, version, actions).          |

### Public Methods

| Method              | Description                                      |
| ------------------- | ------------------------------------------------ |
| `toggleCollapsed()` | Toggles `collapsed` and emits `collapsedChange`. |

### Exported Types

`IvSidebarMode`, `IvSidebarAppearance`, `IvSidebarPosition`.

---

## Styling & Accessibility

- Scoped tokens live in [`sidebar.tokens.scss`](../../src/sidebar/sidebar/sidebar.tokens.scss) (`--iv-sidebar-width`, `--iv-sidebar-collapsed-width`, `--iv-sidebar-transition-duration`).
- Renders `<aside [attr.aria-label]="ariaLabel()">`; clicking the mobile backdrop in `overlay` mode automatically collapses the sidebar.
