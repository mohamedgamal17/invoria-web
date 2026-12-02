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

| Folder Index                                 | Layer                                    | Contents                                                                                                                  |
| -------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [primitives/README.md](primitives/README.md) | Design-system primitives (`<iv-*>`)      | 19 token-driven UI primitives (actions, cards, forms, lists, trees, menus, navigation, sidebar, overlays, dialog)         |
| [composite/README.md](composite/README.md)   | Feature composite components (`<app-*>`) | 18 Invoria Web UI patterns (filters, page headers, skeletons, KPIs, charts, confirm dialog, financial obligation widgets) |

---

## Fast Component Lookup (Humans & AI)

### `<iv-*>` Design-System Primitives

| Selector               | Exported Class                                                           | Category           | Doc                                                            |
| ---------------------- | ------------------------------------------------------------------------ | ------------------ | -------------------------------------------------------------- |
| `<iv-button>`          | `IvButtonComponent`                                                      | Actions            | [primitives/button.md](primitives/button.md)                   |
| `<iv-card>`            | `IvCardComponent`                                                        | Layout & Surfaces  | [primitives/card.md](primitives/card.md)                       |
| `<iv-label>`           | `IvLabelComponent`                                                       | Forms & Inputs     | [primitives/label.md](primitives/label.md)                     |
| `<iv-float-label>`     | `IvFloatLabelComponent`                                                  | Forms & Inputs     | [primitives/float-label.md](primitives/float-label.md)         |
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
| `<iv-overlay-panel>`   | `IvOverlayPanelComponent`                                                | Overlays & Dialogs | [primitives/overlay-panel.md](primitives/overlay-panel.md)     |
| `<iv-dialog>`          | `IvDialogComponent`                                                      | Overlays & Dialogs | [primitives/dialog.md](primitives/dialog.md)                   |

### `<app-*>` Feature Composite Components

| Selector                                   | Exported Class / Service                         | Role               | Doc                                                                                                |
| ------------------------------------------ | ------------------------------------------------ | ------------------ | -------------------------------------------------------------------------------------------------- |
| `<app-autosearch>`                         | `AutosearchComponent`                            | Filters & Search   | [composite/autosearch.md](composite/autosearch.md)                                                 |
| `<app-name-filter-panel>`                  | `NameFilterPanelComponent`                       | Filters & Search   | [composite/name-filter-panel.md](composite/name-filter-panel.md)                                   |
| `<app-report-period-filter-panel>`         | `ReportPeriodFilterPanelComponent`               | Filters & Search   | [composite/report-period-filter-panel.md](composite/report-period-filter-panel.md)                 |
| `<app-page-header>`                        | `PageHeaderComponent`                            | Layout & Chrome    | [composite/page-header.md](composite/page-header.md)                                               |
| `<app-details-toolbar>`                    | `DetailsToolbarComponent`                        | Layout & Chrome    | [composite/details-toolbar.md](composite/details-toolbar.md)                                       |
| `<app-surface-card>`                       | `SurfaceCardComponent`                           | Layout & Chrome    | [composite/surface-card.md](composite/surface-card.md)                                             |
| `<app-status-steps>`                       | `StatusStepsComponent`                           | Layout & Chrome    | [composite/status-steps.md](composite/status-steps.md)                                             |
| `<app-list-skeleton>`                      | `ListSkeletonComponent`                          | Loading & Feedback | [composite/list-skeleton.md](composite/list-skeleton.md)                                           |
| `<app-details-skeleton>`                   | `DetailsSkeletonComponent`                       | Loading & Feedback | [composite/details-skeleton.md](composite/details-skeleton.md)                                     |
| `<app-empty-state>`                        | `EmptyStateComponent`                            | Loading & Feedback | [composite/empty-state.md](composite/empty-state.md)                                               |
| `<app-error-card>`                         | `ErrorCardComponent`                             | Loading & Feedback | [composite/error-card.md](composite/error-card.md)                                                 |
| `<app-confirm-dialog>`                     | `ConfirmDialogComponent`, `ConfirmDialogService` | Loading & Feedback | [composite/confirm-dialog.md](composite/confirm-dialog.md)                                         |
| `<app-kpi-card>`                           | `KpiCardComponent`                               | Metrics & Data Viz | [composite/kpi-card.md](composite/kpi-card.md)                                                     |
| `<app-chart-card>`                         | `ChartCardComponent`                             | Metrics & Data Viz | [composite/chart-card.md](composite/chart-card.md)                                                 |
| `<app-financial-obligation-list>`          | `FinancialObligationListComponent`               | Financial          | [composite/financial-obligation-list.md](composite/financial-obligation-list.md)                   |
| `<app-financial-obligation-overview-card>` | `FinancialObligationOverviewCardComponent`       | Financial          | [composite/financial-obligation-overview-card.md](composite/financial-obligation-overview-card.md) |
| `<app-settle-modal>`                       | `SettleModalComponent`                           | Financial          | [composite/settle-modal.md](composite/settle-modal.md)                                             |
| `<app-settlements-tab>`                    | `SettlementsTabComponent`                        | Financial          | [composite/settlements-tab.md](composite/settlements-tab.md)                                       |

---

## Interactive Previews & Design Rules

- **Storybook:** Run `npm run storybook:workspace -- @invoria/ui` to browse interactive stories on `http://localhost:6101`.
- **Rules:** All components use `ChangeDetectionStrategy.OnPush`, Signal I/O, external templates, semantic tokens (no hardcoded hex/rgb colors), and never inject feature services or `Router`. See [`../.agents/GEMINI.md`](../.agents/GEMINI.md).
