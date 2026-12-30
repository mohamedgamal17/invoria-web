# Shared API — Inputs, Outputs, Models & Types

All `<iv-*>` primitives in `@invoria/ui` inherit from a clean hierarchy of abstract base directives under [`src/common/`](../src/common/index.ts). Instead of repeating identical tables across 19 component docs, every component doc links directly to the base directive(s) below.

```text
IvBaseComponent
├── IvAlertComponent, IvBreadcrumbComponent, IvCardComponent, IvDividerComponent,
│   IvFloatLabelComponent, IvLabelComponent, IvListComponent, IvNavigationMenuComponent,
│   IvPaginatorComponent, IvProgressBarComponent, IvSidebarComponent, IvSidebarSectionComponent,
│   IvStepBarComponent, IvStepPanelComponent, IvStepperComponent, IvTabPanelComponent,
│   IvTabListComponent, IvTabsComponent, IvTableComponent, IvTagComponent,
│   IvTimelineComponent, IvTimelineItemComponent, IvToastComponent, IvTreeComponent
└── IvBaseInteractiveComponent
    ├── IvButtonComponent, IvCheckboxComponent, IvListItemComponent,
    │   IvNavigationItemComponent, IvRadioGroupComponent, IvRadioOptionComponent,
    │   IvStepComponent, IvTabComponent, IvTreeItemComponent
    ├── IvBaseFormControl<TValue>
    │   ├── IvAutocompleteComponent
    │   ├── IvSelectComponent
    │   └── IvBaseInputDirective<TValue>
    │       ├── IvTextInputComponent
    │       └── IvNumberInputComponent
    └── IvBaseOverlayComponent<TCloseReason>
        ├── IvOverlayComponent
        ├── IvOverlayPanelComponent
        ├── IvDialogComponent
        ├── IvDrawerComponent
        └── IvMenuComponent
```

---

## 1. `IvBaseComponent`

Source: [`base-component.directive.ts`](../src/common/base-component/base-component.directive.ts)

Universal accessibility and styling inputs shared by **every** `<iv-*>` component.

### Inputs

| Name         | Type             | Default | Description                                                                                  |
| ------------ | ---------------- | ------- | -------------------------------------------------------------------------------------------- |
| `styleClass` | `string`         | `''`    | Additional CSS class(es) appended to the component's root or inner surface element.          |
| `ariaLabel`  | `string`         | `''`    | Accessible `aria-label` applied to the root or primary interactive element.                  |
| `domId`      | `string \| null` | `null`  | Sets the DOM `id` on the root/inner control element (useful for `<iv-label htmlFor="...">`). |

---

## 2. `IvBaseInteractiveComponent`

Source: [`base-interactive.directive.ts`](../src/common/base-interactive/base-interactive.directive.ts)

Extends [`IvBaseComponent`](#1-ivbasecomponent) for interactive controls (buttons, items, form controls, overlays).

### Inputs

| Name       | Type      | Default | Description                                                                                              |
| ---------- | --------- | ------- | -------------------------------------------------------------------------------------------------------- |
| `disabled` | `boolean` | `false` | Disables user interaction. Combined with CVA disabled state into the `isDisabled` computed signal.       |
| `loading`  | `boolean` | `false` | Marks the control as loading (shows a spinner on buttons/inputs/selects; see component doc for details). |

### Outputs (`IvInteractiveEvents`)

All 12 native DOM event outputs are declared on `IvBaseInteractiveComponent` (see [`event.types.ts`](../src/common/event.types.ts)). Individual components wire the relevant DOM listeners in their templates:

| Output       | Payload         | Disabled Behavior                         |
| ------------ | --------------- | ----------------------------------------- |
| `click`      | `MouseEvent`    | Suppressed when `isDisabled()` is `true`. |
| `dblclick`   | `MouseEvent`    | Suppressed when `isDisabled()` is `true`. |
| `mousedown`  | `MouseEvent`    | Suppressed when `isDisabled()` is `true`. |
| `mouseup`    | `MouseEvent`    | Suppressed when `isDisabled()` is `true`. |
| `keydown`    | `KeyboardEvent` | Suppressed when `isDisabled()` is `true`. |
| `keyup`      | `KeyboardEvent` | Suppressed when `isDisabled()` is `true`. |
| `mouseenter` | `MouseEvent`    | Always emitted (even when disabled).      |
| `mouseleave` | `MouseEvent`    | Always emitted (even when disabled).      |
| `focus`      | `FocusEvent`    | Always emitted when focused.              |
| `blur`       | `FocusEvent`    | Always emitted when blurred.              |
| `focusin`    | `FocusEvent`    | Always emitted (bubbles natively).        |
| `focusout`   | `FocusEvent`    | Always emitted (bubbles natively).        |

> Check each component's **Shared API Reference** section to see which specific DOM listeners that component binds in its template.

---

## 3. `IvBaseFormControl<TValue>`

Source: [`base-form-control.directive.ts`](../src/common/base-form-control/base-form-control.directive.ts)

Extends [`IvBaseInteractiveComponent`](#2-ivbaseinteractivecomponent) and implements Angular's `ControlValueAccessor` for form controls (`iv-text-input`, `iv-number-input`, `iv-select`).

### Models (Two-Way Bindable)

| Name    | Type     | Description                                                                       |
| ------- | -------- | --------------------------------------------------------------------------------- |
| `value` | `TValue` | Current control value. Supports `[(value)]`, `(valueChange)`, and Reactive Forms. |

### Inputs

| Name          | Type                  | Default   | Description                                                                                             |
| ------------- | --------------------- | --------- | ------------------------------------------------------------------------------------------------------- |
| `size`        | `IvInputSize`         | `'md'`    | Control height, padding, and font scale (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`).                       |
| `placeholder` | `string`              | `''`      | Placeholder text shown when empty (`IvSelectComponent` overrides default to `'Select...'`).             |
| `readonly`    | `boolean`             | `false`   | Prevents editing while keeping focusability and value submission.                                       |
| `valid`       | `boolean \| null`     | `null`    | Visual validation state: `true` = valid (green check), `false` = invalid (red alert), `null` = neutral. |
| `icon`        | `IvIcon \| null`      | `null`    | Optional Lucide icon rendered inside the control.                                                       |
| `iconPos`     | `IvInputIconPosition` | `'start'` | Placement of `icon`: `'start'` or `'end'`.                                                              |
| `clearable`   | `boolean`             | `false`   | Shows a clear button (`X`) when filled, enabled, non-readonly, and not loading.                         |

### Outputs (`IvFormControlEvents`)

| Output         | Payload | Description                                                                               |
| -------------- | ------- | ----------------------------------------------------------------------------------------- |
| `cleared`      | `void`  | Emits when the user clicks the clear button to reset the value.                           |
| `nativeInput`  | `Event` | Raw DOM `input` event from the inner `<input>` on every keystroke or IME update.          |
| `nativeChange` | `Event` | Raw DOM `change` event when the inner `<input>` commits a value (e.g., on blur or Enter). |

---

## 4. `IvBaseInputDirective<TValue>`

Source: [`base-input.directive.ts`](../src/forms/inputs/base/base-input.directive.ts)

Extends [`IvBaseFormControl<TValue>`](#3-ivbaseformcontroltvalue) for text and numeric input primitives (`iv-text-input`, `iv-number-input`).

### Inputs

| Name           | Type                  | Default | Description                                                                         |
| -------------- | --------------------- | ------- | ----------------------------------------------------------------------------------- |
| `loadingPos`   | `IvInputIconPosition` | `'end'` | Where the loading spinner appears when `loading` is `true`: `'start'` or `'end'`.   |
| `prefix`       | `string`              | `''`    | Inline text prefix displayed before the `<input>` field (e.g. `'https://'`, `'$'`). |
| `suffix`       | `string`              | `''`    | Inline text suffix displayed after the `<input>` field (e.g. `'kg'`, `'.com'`).     |
| `name`         | `string \| null`      | `null`  | Native HTML `name` attribute forwarded to the inner `<input>`.                      |
| `autocomplete` | `string \| null`      | `null`  | Native HTML `autocomplete` hint forwarded to the inner `<input>` (e.g. `'email'`).  |

---

## 5. `IvBaseOverlayComponent<TCloseReason>`

Source: [`base-overlay.directive.ts`](../src/common/base-overlay/base-overlay.directive.ts)

Extends [`IvBaseInteractiveComponent`](#2-ivbaseinteractivecomponent) for overlay-family components (`iv-overlay`, `iv-overlay-panel`, `iv-dialog`, `iv-drawer`, `iv-menu`).

### Inputs

| Name                   | Type      | Default | Description                                                               |
| ---------------------- | --------- | ------- | ------------------------------------------------------------------------- |
| `closeOnEscape`        | `boolean` | `true`  | Closes the topmost overlay when the user presses the `Escape` key.        |
| `closeOnOutsideClick`  | `boolean` | `true`  | Closes the topmost overlay when clicking outside its panel (and anchor).  |
| `closeOnBackdropClick` | `boolean` | `true`  | Closes the overlay when clicking its backdrop (when backdrop is enabled). |

### Outputs (`IvOverlayEvents<TCloseReason>`)

**Lifecycle firing order:**

- **Open:** `beforeOpen` → portal attach → `opened` → `visibleChange(true)`
- **Close:** `beforeClose(reason)` → close animation → `closed(reason)` → `visibleChange(false)`

| Output           | Payload         | Description                                                                                           |
| ---------------- | --------------- | ----------------------------------------------------------------------------------------------------- |
| `beforeOpen`     | `void`          | Fires synchronously before the overlay starts opening.                                                |
| `opened`         | `void`          | Fires after the overlay is attached to `document.body` and positioned.                                |
| `beforeClose`    | `TCloseReason`  | Fires synchronously before the close transition starts.                                               |
| `closed`         | `TCloseReason`  | Fires after the close animation completes and the portal is detached.                                 |
| `visibleChange`  | `boolean`       | Fires when visibility changes (`true` on open, `false` on close).                                     |
| `outsideClick`   | `PointerEvent`  | Fires on outside pointer down. Call `$event.preventDefault()` in your handler to veto auto-close.     |
| `backdropClick`  | `MouseEvent`    | Fires on backdrop click. Call `$event.preventDefault()` in your handler to veto auto-close.           |
| `escapeKeyClose` | `KeyboardEvent` | Fires on Escape key while topmost. Call `$event.preventDefault()` in your handler to veto auto-close. |

---

## 6. Shared Types & Constants

Defined in [`common.types.ts`](../src/common/common.types.ts) and [`form-control.types.ts`](../src/common/base-form-control/form-control.types.ts):

| Symbol                | Definition                                                    | Used By                                                                                                                                            |
| --------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `IvSize`              | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                        | `IvButtonComponent`, `IvCardComponent`, `IvDialogComponent`, `IvLabelComponent`, `IvListComponent`, `IvTreeComponent`, `IvNavigationMenuComponent` |
| `IvIconPosition`      | `'start' \| 'end'`                                            | `IvButtonComponent`, `IvLabelComponent`                                                                                                            |
| `IvIcon`              | `LucideIconData`                                              | All icon-accepting `iv-*` components                                                                                                               |
| `IV_ICON_SIZES`       | `{ xs: 12, sm: 14, md: 16, lg: 18, xl: 20 }`                  | Icon sizing lookup by `IvSize`                                                                                                                     |
| `IvCloseReason`       | `'escape' \| 'outside-click' \| 'backdrop' \| 'programmatic'` | `IvOverlayComponent`, `IvOverlayPanelComponent`, `IvMenuComponent` (plus `'close-button'` in `IvDialogComponent`)                                  |
| `IvInputSize`         | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                        | `IvTextInputComponent`, `IvNumberInputComponent`, `IvSelectComponent`                                                                              |
| `IvInputIconPosition` | `'start' \| 'end'`                                            | `IvTextInputComponent`, `IvNumberInputComponent`, `IvSelectComponent`                                                                              |
| `IV_INPUT_ICON_SIZES` | `{ xs: 12, sm: 14, md: 16, lg: 18, xl: 20 }`                  | Form control icon sizing lookup                                                                                                                    |
| `IvTextInputType`     | `'text' \| 'email' \| 'phone' \| 'url'`                       | `IvTextInputComponent`                                                                                                                             |
| `IvNumberInputMode`   | `'decimal' \| 'integer'`                                      | `IvNumberInputComponent`                                                                                                                           |
