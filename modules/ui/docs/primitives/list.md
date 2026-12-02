# List (`<iv-list>`)

- **Class:** `IvListComponent`
- **Selector:** `iv-list`
- **Import:** `import { IvListComponent, IvListItemComponent } from '@invoria/ui';`
- **Source:** [`list.component.ts`](../../src/list/list/list.component.ts)

A layout container that arranges projected [`<iv-list-item>`](./list-item.md) children vertically or horizontally with configurable spacing, optional dividers, and a shared default item variant.

---

## Examples

### Vertical List with Dividers

```html
<iv-list direction="vertical" gap="none" [divide]="true" ariaLabel="Settings sections">
  <iv-list-item label="Profile" [active]="true" (click)="selectTab('profile')" />
  <iv-list-item label="Security" badge="2" (click)="selectTab('security')" />
  <iv-list-item label="Billing" [disabled]="true" />
</iv-list>
```

### Horizontal Underline Tabs

```html
<iv-list direction="horizontal" gap="md" variant="underline">
  <iv-list-item
    label="Overview"
    [active]="activeTab() === 'overview'"
    (click)="activeTab.set('overview')"
  />
  <iv-list-item
    label="Activity"
    [active]="activeTab() === 'activity'"
    (click)="activeTab.set('activity')"
  />
</iv-list>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`. (`ariaLabel` is bound to `role="list"`.)

---

## Component API

### Inputs

| Name        | Type                        | Default      | Description                                                                                     |
| ----------- | --------------------------- | ------------ | ----------------------------------------------------------------------------------------------- |
| `direction` | `IvListDirection`           | `'vertical'` | Layout axis: `'vertical' \| 'horizontal'`.                                                      |
| `gap`       | `IvListGap`                 | `'sm'`       | Space between items: `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`.                          |
| `divide`    | `boolean`                   | `false`      | Draws dividers between child `iv-list-item` rows/columns.                                       |
| `variant`   | `IvListItemVariant \| null` | `null`       | Default visual style inherited by child `iv-list-item`s (`'default' \| 'pill' \| 'underline'`). |

### Content Projection Slots

| Slot                       | Description                                            |
| -------------------------- | ------------------------------------------------------ |
| Default (`<ng-content />`) | Projected `<iv-list-item>` elements (or custom items). |

### Exported Types

`IvListDirection`, `IvListGap`, `IvListItemVariant`.

---

## Styling & Accessibility

- Scoped tokens live in [`list.tokens.scss`](../../src/list/list/list.tokens.scss) (`--iv-list-gap-*`).
- Renders `<div role="list">` and coordinates `direction`, `divide`, and `variant` with child `IvListItemComponent` instances via DI.
