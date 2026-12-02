# Label (`<iv-label>`)

- **Class:** `IvLabelComponent`
- **Selector:** `iv-label`
- **Import:** `import { IvLabelComponent } from '@invoria/ui';`
- **Source:** [`label.component.ts`](../../src/forms/label/label.component.ts)

A form field `<label>` primitive supporting size scaling, `htmlFor` association, required asterisk indicator, disabled styling, and Lucide icons.

---

## Examples

### Paired with an Input via `htmlFor` & `domId`

```html
<div class="flex flex-col gap-1.5">
  <iv-label htmlFor="email-input" text="Email Address" [required]="true" />
  <iv-text-input domId="email-input" type="email" placeholder="you@company.com" />
</div>
```

### With Icon & Projected Content

```typescript
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Lock } from 'lucide-angular';
import { IvLabelComponent } from '@invoria/ui';

@Component({
  selector: 'app-password-field-label',
  standalone: true,
  imports: [IvLabelComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-label htmlFor="secret-code" [icon]="lockIcon" iconPos="start" size="sm">
      Access Code
    </iv-label>
  `,
})
export class PasswordFieldLabelComponent {
  readonly lockIcon = Lock;
}
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent):

- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`.

---

## Component API

### Inputs

| Name       | Type             | Default   | Description                                                        |
| ---------- | ---------------- | --------- | ------------------------------------------------------------------ |
| `size`     | `IvSize`         | `'md'`    | Typography and icon size (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`). |
| `text`     | `string`         | `''`      | Label text (can also project content inside `<iv-label>`).         |
| `htmlFor`  | `string \| null` | `null`    | Sets the native `<label for="...">` attribute.                     |
| `required` | `boolean`        | `false`   | Renders a `*` required indicator after the label text.             |
| `disabled` | `boolean`        | `false`   | Applies disabled styling and `aria-disabled="true"`.               |
| `icon`     | `IvIcon \| null` | `null`    | Optional Lucide icon data.                                         |
| `iconPos`  | `IvIconPosition` | `'start'` | Icon position relative to text: `'start' \| 'end'`.                |

### Content Projection Slots

| Slot                       | Description                                            |
| -------------------------- | ------------------------------------------------------ |
| Default (`<ng-content />`) | Custom label text or markup rendered alongside `text`. |

---

## Styling & Accessibility

- Scoped tokens live in [`label.tokens.scss`](../../src/forms/label/label.tokens.scss) (`--iv-label-font-*`).
- Always match `htmlFor` on `<iv-label>` with `domId` on `<iv-text-input>`, `<iv-number-input>`, or `<iv-select>` so clicking the label focuses the control.
