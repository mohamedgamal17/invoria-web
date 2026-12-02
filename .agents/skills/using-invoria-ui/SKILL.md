---
name: using-invoria-ui
description: Use when building or editing templates, forms, buttons, cards, dialogs, menus, sidebars, navigation, overlays, or shared widgets in any Invoria Web module — helps discover and correctly use `@invoria/ui` (`<iv-*>` primitives and `<app-*>` composite components), inherited base inputs/outputs, design tokens, and barrel imports.
compatibility: Invoria Web (Angular 21)
---

# Using `@invoria/ui`

`@invoria/ui` is the shared UI library in `modules/ui/`. Before writing custom markup or duplicating UI controls in any feature module, inspect what `@invoria/ui` already provides.

## 1. Fast Discovery Chain

1. **Quick lookup & selector map:** Read [`modules/ui/docs/README.md`](../../../modules/ui/docs/README.md) to map your UI need to an `<iv-*>` primitive or `<app-*>` composite component.
2. **Library architecture & setup:** Read [`modules/ui/README.md`](../../../modules/ui/README.md) and [`modules/ui/docs/getting-started.md`](../../../modules/ui/docs/getting-started.md).
3. **Inherited inputs, outputs & types:** Read [`modules/ui/docs/shared-api.md`](../../../modules/ui/docs/shared-api.md) (`IvBaseComponent`, `IvBaseInteractiveComponent`, `IvBaseFormControl`, `IvBaseInputDirective`, `IvBaseOverlayComponent`).
4. **Component-specific API & examples:** Read `modules/ui/docs/primitives/<name>.md` or `modules/ui/docs/composite/<name>.md`.

## 2. Picking the Right Layer

| Need                                                                                                                                                           | Use                                                                                                                                  | Where to check                         |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| Buttons, cards, labels, floating labels, text/number inputs, selects, lists, trees, menus, nav menus, sidebars, popovers, dialogs                              | `<iv-*>` primitives (`IvButtonComponent`, `IvCardComponent`, `IvTextInputComponent`, `IvSelectComponent`, `IvDialogComponent`, etc.) | `modules/ui/docs/primitives/README.md` |
| App-specific shared patterns (entity autosearch, ECharts wrapper, KPI tile, skeletons, page headers, confirm dialog, settle modal, financial obligation lists) | `<app-*>` composite components (`AutosearchComponent`, `ChartCardComponent`, `KpiCardComponent`, `ConfirmDialogService`, etc.)       | `modules/ui/docs/composite/README.md`  |

> Note: Feature modules following PrimeNG-first guidelines for `p-table` / `p-paginator` / `p-toast` continue using PrimeNG where appropriate, while reusing `@invoria/ui` primitives and composite components instead of rebuilding custom UI controls.

## 3. Usage Best Practices

- **Barrel imports only:** Always import from `'@invoria/ui'` (never deep paths into `modules/ui/src/...`).
- **Reactive Forms & Signal binding:** `iv-text-input`, `iv-number-input`, `iv-select`, and `app-autosearch` implement `ControlValueAccessor` (compatible with `formControlName` / `[formControl]`) and also support Signal two-way binding (`[(value)]` / `[(selected)]`).
- **Label association:** Pair `htmlFor` on `<iv-label>` with `domId` on `<iv-text-input>`, `<iv-number-input>`, or `<iv-select>`.
- **Confirmations:** Never render `<p-confirmDialog>` in feature pages — inject `ConfirmDialogService` from `@invoria/ui` and subscribe to `confirm(...)`.
- **Charts:** Always wrap ECharts in `<app-chart-card>`.
- **Token customization:** Override `--iv-*` CSS custom properties locally instead of using `::ng-deep` or hardcoded hex colors (see [`modules/ui/docs/design-tokens.md`](../../../modules/ui/docs/design-tokens.md)).
- **Code sample & TS naming:** Use descriptive identifiers (>= 2 characters) per `ts-naming-conventions`.
