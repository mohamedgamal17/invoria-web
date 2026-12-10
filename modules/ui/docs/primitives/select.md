# Select (`<iv-select>`)

- **Class:** `IvSelectComponent<TValue = unknown>`
- **Selector:** `iv-select`
- **Import:** `import { IvSelectComponent, type IvSelectOption } from '@invoria/ui';`
- **Source:** [`select.component.ts`](../../src/forms/select/select.component.ts)

A dropdown select primitive composing [`iv-overlay-panel`](./overlay-panel.md) and [`iv-list`](./list.md) / [`iv-list-item`](./list-item.md). Supports single and multi-select (with removable chips and automatic overflow-to-count summary), keyboard navigation, custom templates, and Reactive Forms (`ControlValueAccessor`).

---

## Examples

### Single Select

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IvSelectComponent, type IvSelectOption } from '@invoria/ui';

@Component({
  selector: 'app-status-picker',
  standalone: true,
  imports: [IvSelectComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-select
      [options]="statusOptions"
      [(value)]="selectedStatus"
      placeholder="Choose status"
      [clearable]="true"
    />
  `,
})
export class StatusPickerComponent {
  readonly statusOptions: IvSelectOption<string>[] = [
    { label: 'Draft', value: 'draft', description: 'Editable before submission' },
    { label: 'Confirmed', value: 'confirmed' },
    { label: 'Cancelled', value: 'cancelled', disabled: true },
  ];

  readonly selectedStatus = signal<string | null>(null);
}
```

### Multi-Select with Reactive Forms

```html
<iv-select
  [options]="roleOptions"
  formControlName="roles"
  [multiple]="true"
  selectedItemsLabel="{0} roles selected"
  placeholder="Select roles..."
/>
```

### Custom Option Template (`#option`)

```html
<iv-select [options]="warehouseOptions" [(value)]="warehouseId">
  <ng-template #option let-item let-isSelected="selected">
    <div class="flex items-center justify-between w-full">
      <span>{{ item.label }}</span>
      @if (isSelected) {
      <span>Active</span>
      }
    </div>
  </ng-template>
</iv-select>
```

---

## Shared API Reference

Extends [`IvBaseFormControl<TValue | readonly TValue[] | null>`](../shared-api.md#3-ivbaseformcontroltvalue):

- **Inherited model:** `value` (`TValue | readonly TValue[] | null`, default `null`).
- **Inherited inputs:** `styleClass`, `ariaLabel`, `domId`, `disabled`, `loading`, `size` (type `IvSelectSize`), `placeholder` (**overridden default: `'Select...'`**), `readonly`, `valid`, `icon`, `iconPos`, `clearable`.
- **Inherited outputs:** `cleared`, plus `focus` and `blur` wired on the combobox trigger (`nativeInput` / `nativeChange` are not emitted because there is no inner `<input>`).

---

## Component API

### Models (Two-Way Bindable)

| Name   | Type      | Default | Description                                  |
| ------ | --------- | ------- | -------------------------------------------- |
| `open` | `boolean` | `false` | Controls whether the dropdown panel is open. |

### Inputs

| Name                      | Type                                                               | Default                  | Description                                                                                        |
| ------------------------- | ------------------------------------------------------------------ | ------------------------ | -------------------------------------------------------------------------------------------------- |
| `options`                 | `readonly IvSelectOption<TValue>[]`                                | `[]`                     | List of selectable options (`label`, `value`, `disabled?`, `icon?`, `description?`, `ariaLabel?`). |
| `multiple`                | `boolean`                                                          | `false`                  | Enables multi-selection with checkboxes and removable chips in the trigger.                        |
| `dropdownIcon`            | `IvIcon \| null`                                                   | `null`                   | Custom Lucide icon replacing the default `ChevronDown`.                                            |
| `rotateDropdownIcon`      | `boolean \| null`                                                  | `null`                   | Whether to rotate the dropdown icon on open (defaults to `true` when using the built-in chevron).  |
| `selectedItemsLabel`      | `string`                                                           | `'{0} selected'`         | Summary text template when multi-select chips overflow the trigger width.                          |
| `emptyMessage`            | `string`                                                           | `'No options available'` | Fallback text shown when `options` is empty.                                                       |
| `maxPanelHeight`          | `string`                                                           | `'16.25rem'`             | Max scrollable height of the options panel.                                                        |
| `placement`               | `IvOverlayPanelPlacement`                                          | `'bottom-start'`         | Preferred panel placement relative to trigger.                                                     |
| `offset`                  | `IvOverlayPanelOffset`                                             | `6`                      | Gap in pixels between trigger and panel.                                                           |
| `matchAnchorWidth`        | `boolean`                                                          | `true`                   | Matches panel width to the trigger element width.                                                  |
| `anchorWidthMode`         | `IvOverlayAnchorWidthMode` (`'exact' \| 'min'`)                    | `'exact'`                | Controls whether `matchAnchorWidth` sets exact `width` or `min-width`.                             |
| `closeOnSelect`           | `boolean \| null`                                                  | `null`                   | Auto-close after picking an option (defaults to `true` for single-select, `false` for multi).      |
| `compareWith`             | `(left: TValue, right: TValue) => boolean`                         | `Object.is`              | Custom equality comparator for object option values.                                               |
| `panelStyleClass`         | `string`                                                           | `''`                     | Extra CSS class(es) applied to the overlay panel wrapper.                                          |
| `optionTemplate`          | `TemplateRef<IvSelectOptionTemplateContext<TValue>> \| null`       | `null`                   | Programmatic alternative to `#option` projected template.                                          |
| `selectedItemTemplate`    | `TemplateRef<IvSelectSelectedItemTemplateContext<TValue>> \| null` | `null`                   | Programmatic alternative to `#selectedItem` projected template.                                    |
| `selectedValueTemplate`   | `TemplateRef<IvSelectValueTemplateContext<TValue>> \| null`        | `null`                   | Programmatic alternative to `#selectedValue` projected template.                                   |
| `selectedSummaryTemplate` | `TemplateRef<IvSelectSummaryTemplateContext<TValue>> \| null`      | `null`                   | Programmatic alternative to `#selectedSummary` projected template.                                 |
| `emptyTemplate`           | `TemplateRef<void> \| null`                                        | `null`                   | Programmatic alternative to `#empty` projected template.                                           |
| `dropdownIconTemplate`    | `TemplateRef<IvSelectDropdownIconTemplateContext> \| null`         | `null`                   | Programmatic alternative to `#dropdownIcon` projected template.                                    |

### Outputs

| Name              | Payload                       | Description                                                        |
| ----------------- | ----------------------------- | ------------------------------------------------------------------ |
| `selectionChange` | `IvSelectChangeEvent<TValue>` | Emits `{ value, selectedOptions }` whenever the selection changes. |
| `opened`          | `void`                        | Emits when the dropdown panel finishes opening.                    |
| `closed`          | `IvOverlayCloseReason`        | Emits when the dropdown panel finishes closing.                    |

### Content Templates

| Template Ref       | Context                                                    | Description                                                  |
| ------------------ | ---------------------------------------------------------- | ------------------------------------------------------------ |
| `#option`          | `{ $implicit: option, index, selected, disabled, active }` | Custom option row renderer.                                  |
| `#selectedItem`    | `{ $implicit: option, index, remove }`                     | Custom chip renderer in multi-select mode.                   |
| `#selectedValue`   | `{ $implicit: value, selectedOptions }`                    | Custom trigger value display (overrides chips/single label). |
| `#selectedSummary` | `{ $implicit: count, selectedOptions }`                    | Custom overflow summary renderer.                            |
| `#empty`           | `void`                                                     | Custom empty state inside the panel.                         |
| `#dropdownIcon`    | `{ open }`                                                 | Custom dropdown indicator renderer.                          |

### Public Methods

| Method     | Description                    |
| ---------- | ------------------------------ |
| `show()`   | Opens the dropdown if enabled. |
| `hide()`   | Closes the dropdown.           |
| `toggle()` | Toggles the dropdown state.    |

### Exported Types

`IvSelectSize`, `IvSelectOption`, `IvSelectChangeEvent`, `IvSelectOptionTemplateContext`, `IvSelectSelectedItemTemplateContext`, `IvSelectValueTemplateContext`, `IvSelectSummaryTemplateContext`, `IvSelectDropdownIconTemplateContext`.

---

## Styling & Accessibility

- Scoped tokens live in [`select.tokens.scss`](../../src/forms/select/select.tokens.scss) (`--iv-select-height-*`, `--iv-select-px-*`, `--iv-select-font-*`).
- Full keyboard navigation on the `role="combobox"` trigger: `ArrowDown`, `ArrowUp`, `Home`, `End`, `Enter`, `Space`, `Escape`, and `Tab`.
