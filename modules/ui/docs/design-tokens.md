# Design Tokens (`--iv-*`)

`@invoria/ui` uses a two-layer CSS custom property architecture so every `<iv-*>` primitive stays theme-consistent inside Invoria Web today while remaining independent of any external UI library.

---

## 1. Global Tokens (`src/styles/tokens.css`)

Source: [`src/styles/tokens.css`](../src/styles/tokens.css)

Global `--iv-*` variables live on `:root` (light mode) and `.dark` (dark mode). They proxy the host application's theme variables (`--c-*`, `--r-*`, `--m-*`, `--ty-*`) with standalone fallbacks.

### Color Tokens

| Token                             | Role                                | Fallback (Light)    |
| --------------------------------- | ----------------------------------- | ------------------- |
| `--iv-color-primary`              | Primary brand accent                | `#0ea5e9`           |
| `--iv-color-primary-hover`        | Primary hover state                 | 88% primary + black |
| `--iv-color-primary-active`       | Primary active/pressed state        | 78% primary + black |
| `--iv-color-primary-foreground`   | Text/icon on primary fill           | `#ffffff`           |
| `--iv-color-primary-subtle`       | Subtle tinted primary background    | 12% primary         |
| `--iv-color-secondary`            | Secondary accent                    | `#0f172a`           |
| `--iv-color-secondary-foreground` | Text/icon on secondary fill         | `#ffffff`           |
| `--iv-color-secondary-subtle`     | Subtle neutral surface background   | 10% secondary       |
| `--iv-color-surface`              | Default card/input/panel background | `#ffffff`           |
| `--iv-color-foreground`           | Primary text color                  | `#0f172a`           |
| `--iv-color-muted-foreground`     | Secondary/placeholder/icon color    | `#64748b`           |
| `--iv-color-border`               | Default border & divider color      | `#e2e8f0`           |
| `--iv-color-success`              | Valid/success state                 | `#10b981`           |
| `--iv-color-danger`               | Invalid/danger state                | `#ef4444`           |
| `--iv-color-focus-ring`           | Keyboard focus outline glow         | 45% `--c-focus`     |

### Geometry, Typography & Motion Tokens

- **Radii**: `--iv-radius-sm` (`0.375rem`), `--iv-radius-md` (`0.5rem`), `--iv-radius-lg` (`0.75rem`), `--iv-radius-xl` (`1rem`), `--iv-radius-pill` (`9999px`)
- **Spacing**: `--iv-space-0-5` through `--iv-space-6`
- **Control Heights**: `--iv-size-7` (`1.75rem`) through `--iv-size-12-5` (`3.125rem`)
- **Typography**: `--iv-font-size-xs` through `--iv-font-size-xl`, `--iv-font-weight-medium` (`500`), `--iv-line-height-none` (`1`)
- **Motion & States**: `--iv-duration-fast` (`150ms`), `--iv-ease-standard`, `--iv-border-width-thin` (`1px`), `--iv-focus-ring-width` (`3px`), `--iv-opacity-disabled` (`0.55`), `--iv-opacity-loading` (`0.8`)

---

## 2. Per-Component Tokens (`*.tokens.scss`)

Each `<iv-*>` primitive defines scoped `:host` tokens in its sibling `*.tokens.scss` file (for example, [`button.tokens.scss`](../src/button/button.tokens.scss), [`card.tokens.scss`](../src/card/card.tokens.scss), [`input.tokens.scss`](../src/forms/inputs/base/input.tokens.scss)).

### Overriding Tokens Locally

Because component tokens live on `:host`, you can customize an instance or section directly from CSS or `[style]` bindings without `::ng-deep`:

```html
<!-- Customize a single button's pill radius and padding -->
<iv-button text="Custom" styleClass="custom-cta" [style.--iv-btn-radius-md]="'9999px'" />
```

```css
/* Or override in a parent feature stylesheet */
.compact-toolbar iv-button {
  --iv-btn-height-md: 2rem;
  --iv-btn-px-md: 0.75rem;
}
```

---

## 3. Dark Mode

Dark mode is triggered automatically by the `.dark` class on `<html>` (managed by `ThemeService` in `@invoria/core`). Both `tokens.css` and component tokens adapt via `color-mix()` and CSS variable inheritance — no component-level dark-mode props are required.
