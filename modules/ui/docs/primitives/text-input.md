# Text Input (`<iv-text-input>`)

- **Class:** `IvTextInputComponent`
- **Selector:** `iv-text-input`
- **Import:** `import { IvTextInputComponent } from '@invoria/ui';`
- **Source:** [`text-input.component.ts`](../../src/forms/inputs/text-input/text-input.component.ts)

A full-featured text input primitive supporting `text`, `email`, `phone`, and `url` modes, progressive input masking, prefix/suffix adornments, Lucide icons, validation states, loading indicator, clear button, and Reactive Forms (`ControlValueAccessor`).

---

## Examples

### Basic Two-Way Signal Binding

```html
<iv-text-input [(value)]="searchQuery" placeholder="Search products..." [clearable]="true" />
```

### Reactive Forms with Validation & Prefix

```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Mail } from 'lucide-angular';
import { IvLabelComponent, IvTextInputComponent } from '@invoria/ui';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule, IvLabelComponent, IvTextInputComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form [formGroup]="contactForm" class="flex flex-col gap-3">
      <iv-label htmlFor="contact-email" text="Email" [required]="true" />
      <iv-text-input
        domId="contact-email"
        type="email"
        formControlName="email"
        [icon]="mailIcon"
        placeholder="name@company.com"
        [valid]="emailValidState()"
      />
    </form>
  `,
})
export class ContactFormComponent {
  private readonly formBuilder = inject(FormBuilder);
  readonly mailIcon = Mail;

  readonly contactForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
  });

  emailValidState(): boolean | null {
    const control = this.contactForm.controls.email;
    return control.touched ? control.valid : null;
  }
}
```

### Masked Phone Input

Mask tokens: `9` = digit (`0-9`), `a` = letter (`a-z`, `A-Z`), `*` = alphanumeric, `\` = escape next character as literal.

```html
<!-- Displays "(010) 1234-5678", emits raw digits "01012345678" because unmask=true -->
<iv-text-input
  type="phone"
  mask="(999) 9999-9999"
  [unmask]="true"
  [(value)]="phoneNumber"
  placeholder="(010) 0000-0000"
/>
```

---

## Shared API Reference

Extends [`IvBaseInputDirective<string>`](../shared-api.md#4-ivbaseinputdirectivetvalue) (which extends `IvBaseFormControl<string>` → `IvBaseInteractiveComponent` → `IvBaseComponent`):

- **Inherited model:** `value` (`string`, default `''`).
- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`, `size`, `placeholder`, `readonly`, `valid`, `icon`, `iconPos`, `clearable`, `loadingPos`, `prefix`, `suffix`, `name`, `autocomplete`.
- **Inherited outputs:** `cleared`, `nativeInput`, `nativeChange`, plus `focus` and `blur` wired on the inner `<input>`.

---

## Component API

### Inputs

| Name        | Type              | Default  | Description                                                                                |
| ----------- | ----------------- | -------- | ------------------------------------------------------------------------------------------ |
| `type`      | `IvTextInputType` | `'text'` | Input type: `'text' \| 'email' \| 'phone' \| 'url'` (`'phone'` renders `tel`).             |
| `minLength` | `number \| null`  | `null`   | Sets native `minlength` attribute.                                                         |
| `maxLength` | `number \| null`  | `null`   | Sets native `maxlength` attribute.                                                         |
| `mask`      | `string \| null`  | `null`   | Optional mask pattern using `9` (digit), `a` (letter), `*` (alphanumeric), and literals.   |
| `unmask`    | `boolean`         | `false`  | When `true` and `mask` is set, emits unformatted raw characters to `value` / form control. |

### Exported Types

`IvTextInputType`, `IvInputSize`, `IvInputIconPosition`.

---

## Styling & Accessibility

- Scoped tokens live in [`input.tokens.scss`](../../src/forms/inputs/base/input.tokens.scss) (`--iv-input-bg`, `--iv-input-border`, `--iv-input-focus-ring`, `--iv-input-height-*`).
- Sets `aria-invalid="true"` when `valid === false` and `aria-busy="true"` when `loading === true`.
