# Card (`<iv-card>`)

- **Class:** `IvCardComponent`
- **Selector:** `iv-card`
- **Import:** `import { IvCardComponent } from '@invoria/ui';`
- **Source:** [`card.component.ts`](../../src/card/card.component.ts)

A flexible surface container supporting visual variants, size scales, padding levels, and optional header/footer projection slots.

---

## Examples

### Basic Card

```html
<iv-card variant="outlined" padding="md">
  <p>Order summary details go here.</p>
</iv-card>
```

### With Header & Footer Slots

```html
<iv-card variant="elevated" size="lg" padding="lg">
  <div ivCardHeader>
    <h3>Invoice #INV-1042</h3>
  </div>

  <p>Total due: 1,250.00 EGP</p>

  <div ivCardFooter>
    <iv-button appearance="outline" variant="secondary" text="Download PDF" />
  </div>
</iv-card>
```

### Variants

```html
<iv-card variant="default">Default bordered surface</iv-card>
<iv-card variant="outlined">Stronger outline surface</iv-card>
<iv-card variant="elevated">Shadowed surface</iv-card>
<iv-card variant="filled">Subtle tinted background</iv-card>
<iv-card variant="ghost">Transparent surface</iv-card>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`. (Renders a `<section>` with `[attr.aria-label]="ariaLabel() || null"`.)

---

## Component API

### Inputs

| Name      | Type                    | Default     | Description                                                                   |
| --------- | ----------------------- | ----------- | ----------------------------------------------------------------------------- |
| `variant` | `IvCardVariant`         | `'default'` | Visual style: `'default' \| 'outlined' \| 'elevated' \| 'filled' \| 'ghost'`. |
| `size`    | `IvCardSize` (`IvSize`) | `'md'`      | Controls border radius, font size, and slot gap (`'xs'`–`'xl'`).              |
| `padding` | `IvCardPadding`         | `'md'`      | Inner padding scale: `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`.        |

### Content Projection Slots

| Slot Selector              | Description                                      |
| -------------------------- | ------------------------------------------------ |
| `[ivCardHeader]`           | Optional header section rendered above the body. |
| Default (`<ng-content />`) | Main card body content.                          |
| `[ivCardFooter]`           | Optional footer section rendered below the body. |

### Exported Types

`IvCardVariant`, `IvCardSize`, `IvCardPadding`.

---

## Styling & Accessibility

- Scoped tokens live in [`card.tokens.scss`](../../src/card/card.tokens.scss) (`--iv-card-bg`, `--iv-card-fg`, `--iv-card-border-color`, `--iv-card-padding-*`, `--iv-card-radius-*`, `--iv-card-shadow-*`).
- Pass `ariaLabel` when a card acts as an independent landmark region without a visible heading.
