# Sidebar Section (`<iv-sidebar-section>`)

- **Class:** `IvSidebarSectionComponent`
- **Selector:** `iv-sidebar-section`
- **Import:** `import { IvSidebarSectionComponent } from '@invoria/ui';`
- **Source:** [`sidebar-section.component.ts`](../../src/sidebar/sidebar-section/sidebar-section.component.ts)

A grouping wrapper used inside [`<iv-sidebar>`](./sidebar.md) that displays an uppercase section heading when expanded and automatically hides the heading when the parent sidebar collapses into icon-rail mode.

---

## Examples

```html
<iv-sidebar>
  <iv-sidebar-section label="Inventory">
    <iv-list variant="pill">
      <iv-list-item label="Products" [icon]="packageIcon" />
      <iv-list-item label="Batches" [icon]="layersIcon" />
    </iv-list>
  </iv-sidebar-section>

  <iv-sidebar-section label="Accounting">
    <iv-list variant="pill">
      <iv-list-item label="Payables" [icon]="walletIcon" />
    </iv-list>
  </iv-sidebar-section>
</iv-sidebar>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`.

---

## Component API

### Inputs

| Name    | Type     | Default | Description                                                                                                         |
| ------- | -------- | ------- | ------------------------------------------------------------------------------------------------------------------- |
| `label` | `string` | `''`    | Section heading text (also bound to `role="group"` `aria-label`; hidden visually when parent sidebar is collapsed). |

### Content Projection Slots

| Slot                       | Description                                              |
| -------------------------- | -------------------------------------------------------- |
| Default (`<ng-content />`) | Navigation list, tree, or menu items inside the section. |

---

## Styling & Accessibility

- Scoped tokens live in [`sidebar-section.tokens.scss`](../../src/sidebar/sidebar-section/sidebar-section.tokens.scss) (`--iv-sidebar-section-label-px`, `--iv-sidebar-section-label-py`, `--iv-sidebar-section-label-font-size`).
- Wraps content in `role="group"` with `[attr.aria-label]="label() || null"` so screen readers preserve group context even when the visual label is hidden in collapsed mode.
