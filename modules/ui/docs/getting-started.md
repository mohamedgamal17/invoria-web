# Getting Started with `@invoria/ui`

This guide explains how to import, style, and use `@invoria/ui` components in Invoria Web.

---

## 1. Importing Components & Types

Always import symbols from the `@invoria/ui` public barrel (`modules/ui/src/index.ts`). Never import internal subpaths from `modules/ui/src/...` inside feature modules.

```typescript
import {
  IvButtonComponent,
  IvSelectComponent,
  type IvSelectOption,
  EmptyStateComponent,
} from '@invoria/ui';
```

---

## 2. Styles & Design Tokens Setup

The library relies on global `--iv-*` CSS custom properties defined in [`src/styles/tokens.css`](../src/styles/tokens.css).

In Invoria Web, the shell application already imports them in `modules/shell/src/styles.css`:

```css
@import 'tailwindcss';
@import './styles/tokens.css';
@import '../../ui/src/styles/tokens.css';
```

Dark mode activates automatically whenever the `.dark` class is present on `document.documentElement` (managed by `ThemeService` in `@invoria/core`).

For details on overriding `--iv-*` variables, see [Design Tokens](./design-tokens.md).

---

## 3. Icons

All `<iv-*>` primitives accept Lucide icon data (`IvIcon`, an alias for `LucideIconData` from `lucide-angular`):

```typescript
import { Search, Save } from 'lucide-angular';
import { IvButtonComponent, IvTextInputComponent } from '@invoria/ui';
```

```html
<iv-text-input [icon]="searchIcon" placeholder="Search..." />
<iv-button [icon]="saveIcon" text="Save" />
```

Some `<app-*>` composite components (such as `app-empty-state` and `app-status-steps`) use PrimeIcons CSS class strings (`'pi pi-inbox'`), while `app-kpi-card` uses `LucideIconData`. Check each component doc for the exact icon type.

---

## 4. Forms & Value Binding

Every `<iv-*>` form primitive (`iv-text-input`, `iv-number-input`, `iv-select`) and `app-autosearch` implements Angular's `ControlValueAccessor` **and** exposes a Signal `model()`.

### Option A: Reactive Forms (`formControlName` / `[formControl]`)

```typescript
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IvLabelComponent, IvTextInputComponent } from '@invoria/ui';
```

```html
<form [formGroup]="customerForm">
  <iv-label htmlFor="customer-name" text="Customer Name" [required]="true" />
  <iv-text-input
    domId="customer-name"
    formControlName="name"
    [valid]="customerForm.controls.name.touched ? customerForm.controls.name.valid : null"
  />
</form>
```

### Option B: Signal Two-Way Binding (`[(value)]`)

```html
<iv-text-input [(value)]="searchText" placeholder="Filter items..." [clearable]="true" />
```

---

## 5. Presentational Component Rules

When contributing to `@invoria/ui`:

- Components must remain **purely presentational** (no feature API services, `Router`, or `ActivatedRoute` injections).
- Use `ChangeDetectionStrategy.OnPush` and external HTML templates (`templateUrl`).
- Never use hardcoded hex/rgb colors or raw Tailwind palette classes (`bg-red-500`, `text-emerald-600`). Use `--iv-*` tokens for `<iv-*>` SCSS or semantic Tailwind classes (`bg-surface`, `text-foreground`, `text-danger`) for `<app-*>` templates.
- Every presentational component must have a colocated `*.component.stories.ts` file.

---

## 6. Commands

Run these from the repository root:

```bash
# Run unit tests for @invoria/ui
npm test -w @invoria/ui

# Type-check @invoria/ui
npm run typecheck -w @invoria/ui

# Check Storybook story coverage
npm run check:stories -w @invoria/ui

# Start @invoria/ui Storybook on http://localhost:6101
npm run storybook:workspace -- @invoria/ui
```

---

## Next Steps

- [Shared API (Inputs, Outputs & Types)](./shared-api.md)
- [Design Tokens](./design-tokens.md)
- [Primitives Catalog (`<iv-*>`)](./primitives/README.md)
- [Composite Components Catalog (`<app-*>`)](./composite/README.md)
