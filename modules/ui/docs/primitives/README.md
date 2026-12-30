# Primitives (`<iv-*>`) — Index

Low-level, token-driven UI building blocks exported from `@invoria/ui`. All primitives inherit common inputs/outputs from [Shared API](../shared-api.md) and theme via [Design Tokens](../design-tokens.md).

---

## Catalog by Category

### Actions

| Component           | Selector      | Import        | Summary                                                                      | Doc                    |
| ------------------- | ------------- | ------------- | ---------------------------------------------------------------------------- | ---------------------- |
| `IvButtonComponent` | `<iv-button>` | `@invoria/ui` | Button with variants, appearances, shapes, Lucide icons, and loading spinner | [button.md](button.md) |

### Layout & Surfaces

| Component            | Selector       | Import        | Summary                                                                  | Doc                      |
| -------------------- | -------------- | ------------- | ------------------------------------------------------------------------ | ------------------------ |
| `IvCardComponent`    | `<iv-card>`    | `@invoria/ui` | Surface container with variants, sizes, padding, and header/footer slots | [card.md](card.md)       |
| `IvDividerComponent` | `<iv-divider>` | `@invoria/ui` | Horizontal or vertical separator with solid/dashed strokes and labels    | [divider.md](divider.md) |

### Feedback & Status

| Component                | Selector            | Import        | Summary                                                                  | Doc                                |
| ------------------------ | ------------------- | ------------- | ------------------------------------------------------------------------ | ---------------------------------- |
| `IvTagComponent`         | `<iv-tag>`          | `@invoria/ui` | Semantic tag/badge with tones, variants, dot, icon, and removable action | [tag.md](tag.md)                   |
| `IvAlertComponent`       | `<iv-alert>`        | `@invoria/ui` | Inline alert banner with severities, variants, title, actions, and close | [alert.md](alert.md)               |
| `IvProgressBarComponent` | `<iv-progress-bar>` | `@invoria/ui` | Accessible determinate and indeterminate progress indicator              | [progress-bar.md](progress-bar.md) |
| `IvToastComponent`       | `<iv-toast>`        | `@invoria/ui` | Signal-backed global toast host powered by `IvToastService`              | [toast.md](toast.md)               |

### Forms & Inputs

| Component                | Selector            | Import        | Summary                                                                              | Doc                                |
| ------------------------ | ------------------- | ------------- | ------------------------------------------------------------------------------------ | ---------------------------------- |
| `IvLabelComponent`       | `<iv-label>`        | `@invoria/ui` | Form field label with `htmlFor`, required marker, disabled state, and icon           | [label.md](label.md)               |
| `IvFloatLabelComponent`  | `<iv-float-label>`  | `@invoria/ui` | Floating label wrapper (`in`, `on`, `over`) for inputs and selects                   | [float-label.md](float-label.md)   |
| `IvInputErrorComponent`  | `<iv-input-error>`  | `@invoria/ui` | Lightweight inline input validation error message with optional icon                 | [input-error.md](input-error.md)   |
| `IvCheckboxComponent`    | `<iv-checkbox>`     | `@invoria/ui` | Checkbox with `checked`, `indeterminate`, `description`, `labelPosition`, and CVA    | [checkbox.md](checkbox.md)         |
| `IvRadioGroupComponent`  | `<iv-radio-group>`  | `@invoria/ui` | Radio group coordinating `<iv-radio-option>` items with orientation, size, and CVA   | [radio-group.md](radio-group.md)   |
| `IvTextInputComponent`   | `<iv-text-input>`   | `@invoria/ui` | Text/email/phone/url input with CVA, masks, prefix/suffix, clearable, and validation | [text-input.md](text-input.md)     |
| `IvNumberInputComponent` | `<iv-number-input>` | `@invoria/ui` | Decimal/integer numeric input with CVA, min/max/step, and arrow-key stepping         | [number-input.md](number-input.md) |
| `IvSelectComponent`      | `<iv-select>`       | `@invoria/ui` | Single/multi select dropdown with CVA, chips, overflow summary, and custom templates | [select.md](select.md)             |

### Lists & Trees

| Component             | Selector         | Import        | Summary                                                                           | Doc                          |
| --------------------- | ---------------- | ------------- | --------------------------------------------------------------------------------- | ---------------------------- |
| `IvListComponent`     | `<iv-list>`      | `@invoria/ui` | Horizontal or vertical list container with gap, dividers, and shared item variant | [list.md](list.md)           |
| `IvListItemComponent` | `<iv-list-item>` | `@invoria/ui` | Interactive list row with icon, label/content, badge, active, and disabled states | [list-item.md](list-item.md) |
| `IvTreeComponent`     | `<iv-tree>`      | `@invoria/ui` | Hierarchical tree container with gap, item variant, and connector lines           | [tree.md](tree.md)           |
| `IvTreeItemComponent` | `<iv-tree-item>` | `@invoria/ui` | Recursive expandable tree node with sidebar collapsed-rail flyouts                | [tree-item.md](tree-item.md) |

### Navigation & Menus

| Component                   | Selector               | Import        | Summary                                                                                      | Doc                                      |
| --------------------------- | ---------------------- | ------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `IvMenuComponent`           | `<iv-menu>`            | `@invoria/ui` | Anchored popup menu supporting `IvMenuItem[]` data or projected items                        | [menu.md](menu.md)                       |
| `IvNavigationMenuComponent` | `<iv-navigation-menu>` | `@invoria/ui` | Horizontal/vertical nav container with accordion, sidebar sync, and mobile drawer/popover    | [navigation-menu.md](navigation-menu.md) |
| `IvNavigationItemComponent` | `<iv-navigation-item>` | `@invoria/ui` | RouterLink, external link, or action nav item with inline/overlay submenus                   | [navigation-item.md](navigation-item.md) |
| `IvSidebarComponent`        | `<iv-sidebar>`         | `@invoria/ui` | Responsive app sidebar (`expanded`, `collapsed`, `overlay`, `auto`) with header/footer slots | [sidebar.md](sidebar.md)                 |
| `IvSidebarSectionComponent` | `<iv-sidebar-section>` | `@invoria/ui` | Titled navigation section that auto-hides its heading when sidebar collapses                 | [sidebar-section.md](sidebar-section.md) |

### Overlays & Dialogs

| Component            | Selector       | Import        | Summary                                                                                   | Doc                      |
| -------------------- | -------------- | ------------- | ----------------------------------------------------------------------------------------- | ------------------------ |
| `IvOverlayComponent` | `<iv-overlay>` | `@invoria/ui` | Generic portal primitive for dialogs, drawers, popovers, dropdowns, and anchored overlays | [overlay.md](overlay.md) |
| `IvDialogComponent`  | `<iv-dialog>`  | `@invoria/ui` | Modal dialog with header/footer slots, close button, and optional drag/resize             | [dialog.md](dialog.md)   |
| `IvDrawerComponent`  | `<iv-drawer>`  | `@invoria/ui` | Composable slide-over drawer supporting all edges, variants, and smooth animations        | [drawer.md](drawer.md)   |
| `IvTooltipDirective` | `[ivTooltip]`  | `@invoria/ui` | Anchored portal tooltip triggered on hover and keyboard focus                             | [tooltip.md](tooltip.md) |

---

## Navigation

- Back to [Docs Hub](../README.md)
- See [Shared API](../shared-api.md) for inherited inputs, outputs, and types
- See [Molecules & Organisms (`<iv-*>`)](../components/README.md)
