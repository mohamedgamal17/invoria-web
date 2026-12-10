# Page Header (`<app-page-header>`)

- **Class:** `PageHeaderComponent`
- **Selector:** `app-page-header`
- **Import:** `import { PageHeaderComponent } from '@invoria/ui';`
- **Source:** [`page-header.component.ts`](../../src/ui/page-header/page-header.component.ts)

A standardized top banner for list, detail, and report pages featuring an optional eyebrow + icon, page title, description, optional `[slot=headerTop]` slot (for back links or breadcrumbs), and a right-aligned action slot.

---

## Examples

### List Page Header with Primary CTA

```html
<app-page-header
  eyebrow="Sales"
  eyebrowIcon="pi pi-shopping-cart"
  title="Orders"
  description="Track and manage customer orders."
>
  <p-button label="New Order" icon="pi pi-plus" (onClick)="createOrder()" />
</app-page-header>
```

### Detail Page Header with `headerTop` Slot

```html
<app-page-header eyebrow="Catalog" title="Wireless Mouse" description="SKU: WM-204">
  <div slot="headerTop" class="mb-2">
    <app-details-toolbar (back)="goBack()" />
  </div>
  <p-button label="Edit" icon="pi pi-pencil" (onClick)="editProduct()" />
</app-page-header>
```

---

## Component API

> Standalone `<iv-card>` composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name          | Type                       | Default        | Description                                                           |
| ------------- | -------------------------- | -------------- | --------------------------------------------------------------------- |
| `title`       | `string` **(required)**    | —              | Main `<h1>` heading.                                                  |
| `description` | `string` **(required)**    | —              | Subtitle below the heading.                                           |
| `eyebrow`     | `string`                   | `'Operations'` | Uppercase category eyebrow above the heading.                         |
| `eyebrowIcon` | `IvIcon \| string \| null` | `''`           | Optional Lucide icon (or legacy `'pi pi-*'` string) before `eyebrow`. |

### Content Projection Slots

| Slot Selector              | Description                                                    |
| -------------------------- | -------------------------------------------------------------- |
| `[slot=headerTop]`         | Optional top row above the eyebrow/title (e.g., back toolbar). |
| Default (`<ng-content />`) | Action buttons aligned to the right on desktop.                |
