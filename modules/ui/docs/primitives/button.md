# Button (`<iv-button>`)

- **Class:** `IvButtonComponent`
- **Selector:** `iv-button`
- **Import:** `import { IvButtonComponent } from '@invoria/ui';`
- **Source:** [`button.component.ts`](../../src/button/button.component.ts)

A token-driven button primitive supporting variants, visual appearances, shapes, Lucide icons, loading spinners, and full-width layout.

---

## Examples

### Basic Usage

```html
<iv-button text="Save Changes" (click)="saveChanges()" />
```

### Variants, Appearances & Shapes

```html
<iv-button variant="primary" appearance="solid" text="Primary" />
<iv-button variant="secondary" appearance="outline" text="Cancel" />
<iv-button variant="primary" appearance="ghost" text="Ghost Action" />
<iv-button variant="primary" appearance="link" text="Learn more" />
<iv-button shape="pill" text="Pill Button" />
```

### With Icon & Loading State

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Save } from 'lucide-angular';
import { IvButtonComponent } from '@invoria/ui';

@Component({
  selector: 'app-save-toolbar',
  standalone: true,
  imports: [IvButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-button
      [icon]="saveIcon"
      iconPosition="start"
      text="Save"
      loadingText="Saving..."
      [loading]="isSaving()"
      (click)="submitForm()"
    />
  `,
})
export class SaveToolbarComponent {
  readonly saveIcon = Save;
  readonly isSaving = signal(false);

  submitForm(): void {
    this.isSaving.set(true);
  }
}
```

### Projected Content

```html
<iv-button variant="secondary" appearance="outline" ariaLabel="Notifications">
  <span>Inbox</span>
  <span class="badge">3</span>
</iv-button>
```

---

## Shared API Reference

Extends [`IvBaseInteractiveComponent`](../shared-api.md#2-ivbaseinteractivecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`.
- **Disabled behavior:** `IvButtonComponent` overrides `isDisabled` to `disabled() || loading()`, so clicks are automatically blocked while `loading` is `true`.
- **Wired DOM outputs:** The inner `<button>` binds `click`, `focus`, and `blur` (suppressed `click` when `isDisabled()` is `true`).

---

## Component API

### Inputs

| Name           | Type                      | Default     | Description                                                                  |
| -------------- | ------------------------- | ----------- | ---------------------------------------------------------------------------- |
| `size`         | `IvButtonSize` (`IvSize`) | `'md'`      | Button size: `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`.                         |
| `variant`      | `IvButtonVariant`         | `'primary'` | Color scheme: `'primary' \| 'secondary'`.                                    |
| `appearance`   | `IvButtonAppearance`      | `'solid'`   | Visual style: `'solid' \| 'outline' \| 'ghost' \| 'link'`.                   |
| `shape`        | `IvButtonShape`           | `'default'` | Corner radius style: `'default' \| 'rounded' \| 'pill'`.                     |
| `text`         | `string`                  | `''`        | Button label text (can be combined with or replaced by content projection).  |
| `loadingText`  | `string`                  | `''`        | Label shown instead of `text` / projected content while `loading` is `true`. |
| `icon`         | `IvIcon \| null`          | `null`      | Optional Lucide icon data.                                                   |
| `iconPosition` | `IvButtonIconPosition`    | `'start'`   | Placement of icon and loading spinner: `'start' \| 'end'`.                   |
| `type`         | `IvButtonType`            | `'button'`  | Native button type: `'button' \| 'submit' \| 'reset'`.                       |
| `fullWidth`    | `boolean`                 | `false`     | Expands button width to `100%` of its container.                             |

### Content Projection Slots

| Slot                       | Description                                                                |
| -------------------------- | -------------------------------------------------------------------------- |
| Default (`<ng-content />`) | Custom button content rendered alongside `text` when `loading` is `false`. |

### Exported Types

`IvButtonSize`, `IvButtonVariant`, `IvButtonAppearance`, `IvButtonShape`, `IvButtonIconPosition`, `IvButtonType`.

---

## Styling & Accessibility

- Scoped tokens live in [`button.tokens.scss`](../../src/button/button.tokens.scss) (`--iv-btn-height-*`, `--iv-btn-px-*`, `--iv-btn-primary-*`, `--iv-btn-secondary-*`).
- Sets `[attr.aria-busy]="loading()"` and `[disabled]="isDisabled()"` on the native `<button>`.
- Provide `ariaLabel` for icon-only buttons so screen readers announce the action.
