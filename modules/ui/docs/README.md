# `@invoria/ui` — Documentation Hub

Navigation entry point for humans and AI tools using or maintaining `@invoria/ui`.

---

## Core Guides

| Doc                                      | Read when                                                                  | Key topics                                                                                                                           |
| ---------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| [../README.md](../README.md)             | Onboarding or understanding how the library works                          | Architecture overview, base hierarchy, token layers, quick start                                                                     |
| [getting-started.md](getting-started.md) | Importing components, setting up styles, forms, or running tests/Storybook | Barrel imports, `tokens.css`, Lucide icons, `ControlValueAccessor`, commands                                                         |
| [shared-api.md](shared-api.md)           | Checking inherited inputs, outputs, models, or common types                | `IvBaseComponent`, `IvBaseInteractiveComponent`, `IvBaseFormControl`, `IvBaseInputDirective`, `IvBaseOverlayComponent`, shared types |
| [design-tokens.md](design-tokens.md)     | Customizing colors, sizing, spacing, or dark mode                          | Global `--iv-*` tokens, `.dark` theme, per-component `*.tokens.scss` overrides                                                       |

---

## Component Category Indexes

| Folder Index                                 | Layer                               | Contents                                                                                                                           |
| -------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| [primitives/README.md](primitives/README.md) | Design-system primitives (`<iv-*>`) | 27 token-driven UI primitives (actions, surfaces, feedback, forms, lists, trees, menus, navigation, sidebar, overlays)             |
| [components/README.md](components/README.md) | Molecules & organisms (`<iv-*>`)    | Generic layout-agnostic components (autocomplete, breadcrumb, tabs, stepper, step-bar, timeline, paginator, table, confirm dialog) |

---

## Fast Component Lookup (Humans & AI)

### `<iv-*>` Design-System Primitives

| Selector               | Exported Class                                                           | Category           | Doc                                                            |
| ---------------------- | ------------------------------------------------------------------------ | ------------------ | -------------------------------------------------------------- |
| `<iv-button>`          | `IvButtonComponent`                                                      | Actions            | [primitives/button.md](primitives/button.md)                   |
| `<iv-card>`            | `IvCardComponent`                                                        | Layout & Surfaces  | [primitives/card.md](primitives/card.md)                       |
| `<iv-divider>`         | `IvDividerComponent`                                                     | Layout & Surfaces  | [primitives/divider.md](primitives/divider.md)                 |
| `<iv-tag>`             | `IvTagComponent`                                                         | Feedback & Status  | [primitives/tag.md](primitives/tag.md)                         |
| `<iv-alert>`           | `IvAlertComponent`                                                       | Feedback & Status  | [primitives/alert.md](primitives/alert.md)                     |
| `<iv-progress-bar>`    | `IvProgressBarComponent`                                                 | Feedback & Status  | [primitives/progress-bar.md](primitives/progress-bar.md)       |
| `<iv-toast>`           | `IvToastComponent`, `IvToastService`                                     | Feedback & Status  | [primitives/toast.md](primitives/toast.md)                     |
| `<iv-label>`           | `IvLabelComponent`                                                       | Forms & Inputs     | [primitives/label.md](primitives/label.md)                     |
| `<iv-float-label>`     | `IvFloatLabelComponent`                                                  | Forms & Inputs     | [primitives/float-label.md](primitives/float-label.md)         |
| `<iv-input-error>`     | `IvInputErrorComponent`                                                  | Forms & Inputs     | [primitives/input-error.md](primitives/input-error.md)         |
| `<iv-checkbox>`        | `IvCheckboxComponent`                                                    | Forms & Inputs     | [primitives/checkbox.md](primitives/checkbox.md)               |
| `<iv-radio-group>`     | `IvRadioGroupComponent`, `IvRadioOptionComponent`                        | Forms & Inputs     | [primitives/radio-group.md](primitives/radio-group.md)         |
| `<iv-text-input>`      | `IvTextInputComponent`                                                   | Forms & Inputs     | [primitives/text-input.md](primitives/text-input.md)           |
| `<iv-number-input>`    | `IvNumberInputComponent`                                                 | Forms & Inputs     | [primitives/number-input.md](primitives/number-input.md)       |
| `<iv-select>`          | `IvSelectComponent`                                                      | Forms & Inputs     | [primitives/select.md](primitives/select.md)                   |
| `<iv-list>`            | `IvListComponent`                                                        | Lists & Trees      | [primitives/list.md](primitives/list.md)                       |
| `<iv-list-item>`       | `IvListItemComponent`                                                    | Lists & Trees      | [primitives/list-item.md](primitives/list-item.md)             |
| `<iv-tree>`            | `IvTreeComponent`                                                        | Lists & Trees      | [primitives/tree.md](primitives/tree.md)                       |
| `<iv-tree-item>`       | `IvTreeItemComponent`                                                    | Lists & Trees      | [primitives/tree-item.md](primitives/tree-item.md)             |
| `<iv-menu>`            | `IvMenuComponent`                                                        | Navigation & Menus | [primitives/menu.md](primitives/menu.md)                       |
| `<iv-navigation-menu>` | `IvNavigationMenuComponent`                                              | Navigation & Menus | [primitives/navigation-menu.md](primitives/navigation-menu.md) |
| `<iv-navigation-item>` | `IvNavigationItemComponent`                                              | Navigation & Menus | [primitives/navigation-item.md](primitives/navigation-item.md) |
| `<iv-sidebar>`         | `IvSidebarComponent`                                                     | Navigation & Menus | [primitives/sidebar.md](primitives/sidebar.md)                 |
| `<iv-sidebar-section>` | `IvSidebarSectionComponent`                                              | Navigation & Menus | [primitives/sidebar-section.md](primitives/sidebar-section.md) |
| `<iv-overlay>`         | `IvOverlayComponent`, `IvOverlayStackService`, `computeAnchoredPosition` | Overlays & Dialogs | [primitives/overlay.md](primitives/overlay.md)                 |
| `<iv-dialog>`          | `IvDialogComponent`                                                      | Overlays & Dialogs | [primitives/dialog.md](primitives/dialog.md)                   |
| `<iv-drawer>`          | `IvDrawerComponent` (`IV_DRAWER_COMPONENTS`)                             | Overlays & Dialogs | [primitives/drawer.md](primitives/drawer.md)                   |
| `[ivTooltip]`          | `IvTooltipDirective`, `IvTooltipComponent`                               | Overlays & Dialogs | [primitives/tooltip.md](primitives/tooltip.md)                 |

### `<iv-*>` Molecules & Organisms

| Selector              | Exported Class / Bundle                                                                       | Category            | Doc                                                          |
| --------------------- | --------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------------------ |
| `<iv-item>`           | `IV_ITEM_COMPONENTS` (`iv-item-media`, `content`, `title`, `description`, `trailing`)         | Shared Composition  | [shared-api.md](shared-api.md)                               |
| `<iv-skeleton>`       | `IV_SKELETON_COMPONENTS` (`IvSkeletonComponent`)                                              | Shared Composition  | [shared-api.md](shared-api.md)                               |
| `<iv-listbox>`        | `IV_LISTBOX_COMPONENTS` (`iv-option`, `iv-option-group`, `iv-option-group-label`)             | Forms & Search      | [shared-api.md](shared-api.md)                               |
| `<iv-autocomplete>`   | `IV_AUTOCOMPLETE_COMPONENTS` (`IvAutocompleteComponent`)                                      | Forms & Search      | [components/autocomplete.md](components/autocomplete.md)     |
| `<iv-breadcrumb>`     | `IV_BREADCRUMB_COMPONENTS` (`iv-breadcrumb-item`, `iv-breadcrumb-separator`)                  | Navigation & Flows  | [components/breadcrumb.md](components/breadcrumb.md)         |
| `<iv-menu>`           | `IV_MENU_COMPONENTS` (`iv-menu-item`, `iv-menu-group`, `iv-menu-label`, `iv-menu-separator`)  | Navigation & Menus  | [primitives/menu.md](primitives/menu.md)                     |
| `<iv-tabs>`           | `IV_TABS_COMPONENTS` (`iv-tab-list`, `iv-tab`, `iv-tab-panel`)                                | Navigation & Flows  | [components/tabs.md](components/tabs.md)                     |
| `<iv-stepper>`        | `IV_STEPPER_COMPONENTS` (`iv-step`, `iv-step-panel`, `iv-step-bar`)                           | Navigation & Flows  | [components/stepper.md](components/stepper.md)               |
| `<iv-timeline>`       | `IV_TIMELINE_COMPONENTS` (`iv-timeline-item`)                                                 | Navigation & Flows  | [components/timeline.md](components/timeline.md)             |
| `<iv-paginator>`      | `IvPaginatorComponent`                                                                        | Data & Pagination   | [components/paginator.md](components/paginator.md)           |
| `<iv-table>`          | `IV_TABLE_COMPONENTS` (`caption`, `header`, `body`, `row`, `head`, `cell`, `empty`, `footer`) | Data & Pagination   | [components/table.md](components/table.md)                   |
| `<iv-table-filter>`   | `IV_TABLE_FILTER_COMPONENTS` (`header`, `fields`, `actions`)                                  | Data & Pagination   | [components/table.md](components/table.md)                   |
| `<iv-empty-state>`    | `IV_EMPTY_STATE_COMPONENTS` (`media`, `title`, `description`, `actions`)                      | Composites          | [shared-api.md](shared-api.md)                               |
| `<iv-page-header>`    | `IV_PAGE_HEADER_COMPONENTS` (`breadcrumb`, `eyebrow`, `title`, `description`, `actions`)      | Composites          | [shared-api.md](shared-api.md)                               |
| `<iv-stat-card>`      | `IV_STAT_CARD_COMPONENTS` (`label`, `value`, `trend`, `media`, `footer`)                      | Composites          | [shared-api.md](shared-api.md)                               |
| `<iv-chart-card>`     | `IV_CHART_CARD_COMPONENTS` (`header`, `title`, `description`, `actions`, `empty`)             | Composites          | [shared-api.md](shared-api.md)                               |
| `<iv-toolbar>`        | `IV_TOOLBAR_COMPONENTS` (`start`, `center`, `end`)                                            | Composites          | [shared-api.md](shared-api.md)                               |
| `<iv-confirm-dialog>` | `IvConfirmDialogComponent`, `IvConfirmDialogService`                                          | Feedback & Overlays | [components/confirm-dialog.md](components/confirm-dialog.md) |

### Feature-Owned Shared Widgets

These presentational widgets are not exported by `@invoria/ui`; they live with the owning module and remain feature/shared-module components:

| Selector                                   | Exported Class                             | Location                                                            |
| ------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------- |
| `<app-financial-obligation-list>`          | `FinancialObligationListComponent`         | `@invoria/financial/components/financial-obligation-list/`          |
| `<app-financial-obligation-overview-card>` | `FinancialObligationOverviewCardComponent` | `@invoria/financial/components/financial-obligation-overview-card/` |
| `<app-settle-modal>`                       | `SettleModalComponent`                     | `@invoria/financial/components/settle-modal/`                       |
| `<app-settlements-tab>`                    | `SettlementsTabComponent`                  | `@invoria/financial/components/settlements-tab/`                    |
| `<app-name-filter-panel>`                  | `NameFilterPanelComponent`                 | `modules/management-ui/src/shared/name-filter-panel/`               |
| `<app-report-period-filter-panel>`         | `ReportPeriodFilterPanelComponent`         | `modules/management-ui/src/shared/report-period-filter-panel/`      |

---

## Interactive Previews & Design Rules

- **Storybook:** Run `npm run storybook:workspace -- @invoria/ui` to browse interactive stories on `http://localhost:6101`.
- **Rules:** All components use `ChangeDetectionStrategy.OnPush`, Signal I/O, external templates, semantic tokens (no hardcoded hex/rgb colors), and never inject feature services or `Router`. See [`../.agents/GEMINI.md`](../.agents/GEMINI.md).
