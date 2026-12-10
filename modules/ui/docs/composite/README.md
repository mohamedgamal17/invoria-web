# Composite Components (`<app-*>`) — Index

> [!WARNING]
> **Deprecated Layer:** Feature composite components under [`src/ui/`](../../src/ui/) are considered deprecated and will be removed in a future release. New screens should compose [`<iv-*>` primitives](../primitives/README.md) directly.

Transitional feature-level presentational UI components under [`src/ui/`](../../src/ui/) built using `@invoria/ui` `<iv-*>` primitives, Lucide icons, `--iv-*` design tokens, and Angular Signals (zero PrimeNG dependencies). All components are exported from `@invoria/ui`.

> Note: Unlike [`<iv-*>` primitives](../primitives/README.md), `<app-*>` composite components do not extend the `IvBase*` directive hierarchy in `shared-api.md`; each component declares its exact Signal inputs, outputs, and models below.

---

## Catalog by Role

### Filters & Search

| Component                          | Selector                           | Import        | Summary                                                                    | Doc                                                            |
| ---------------------------------- | ---------------------------------- | ------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `AutosearchComponent`              | `<app-autosearch>`                 | `@invoria/ui` | CVA entity autocomplete with `<iv-text-input>` + `<iv-overlay-panel>`      | [autosearch.md](autosearch.md)                                 |
| `NameFilterPanelComponent`         | `<app-name-filter-panel>`          | `@invoria/ui` | Debounced name filter card used by catalog, customers, and suppliers lists | [name-filter-panel.md](name-filter-panel.md)                   |
| `ReportPeriodFilterPanelComponent` | `<app-report-period-filter-panel>` | `@invoria/ui` | Aggregation period selector (`Daily`, `Monthly`, `Yearly`) for reports     | [report-period-filter-panel.md](report-period-filter-panel.md) |

### Layout & Chrome

| Component                 | Selector                | Import        | Summary                                                                     | Doc                                      |
| ------------------------- | ----------------------- | ------------- | --------------------------------------------------------------------------- | ---------------------------------------- |
| `PageHeaderComponent`     | `<app-page-header>`     | `@invoria/ui` | Page hero banner with eyebrow, title, description, and action slots         | [page-header.md](page-header.md)         |
| `DetailsToolbarComponent` | `<app-details-toolbar>` | `@invoria/ui` | Detail page back-navigation bar with optional title and action slot         | [details-toolbar.md](details-toolbar.md) |
| `SurfaceCardComponent`    | `<app-surface-card>`    | `@invoria/ui` | Elevated/outlined card wrapper (`neutral` / `accent` tone) via `<iv-card>`  | [surface-card.md](surface-card.md)       |
| `StatusStepsComponent`    | `<app-status-steps>`    | `@invoria/ui` | Horizontal order/return progress stepper with active pulse and danger state | [status-steps.md](status-steps.md)       |

### Loading, Feedback & Modals

| Component                                         | Selector                 | Import        | Summary                                                              | Doc                                        |
| ------------------------------------------------- | ------------------------ | ------------- | -------------------------------------------------------------------- | ------------------------------------------ |
| `ListSkeletonComponent`                           | `<app-list-skeleton>`    | `@invoria/ui` | Mobile card and desktop table skeleton loader for paged lists        | [list-skeleton.md](list-skeleton.md)       |
| `DetailsSkeletonComponent`                        | `<app-details-skeleton>` | `@invoria/ui` | 3-tile loading skeleton for entity detail pages                      | [details-skeleton.md](details-skeleton.md) |
| `EmptyStateComponent`                             | `<app-empty-state>`      | `@invoria/ui` | Zero-data placeholder with icon, title, description, and action slot | [empty-state.md](empty-state.md)           |
| `ErrorCardComponent`                              | `<app-error-card>`       | `@invoria/ui` | Inline error display card with retry `<iv-button>`                   | [error-card.md](error-card.md)             |
| `ConfirmDialogComponent` & `ConfirmDialogService` | `<app-confirm-dialog>`   | `@invoria/ui` | Global confirmation dialog host via `<iv-dialog>` and signal facade  | [confirm-dialog.md](confirm-dialog.md)     |

### Metrics & Data Visualization

| Component            | Selector           | Import        | Summary                                                                                       | Doc                            |
| -------------------- | ------------------ | ------------- | --------------------------------------------------------------------------------------------- | ------------------------------ |
| `KpiCardComponent`   | `<app-kpi-card>`   | `@invoria/ui` | Metric summary tile with Lucide icon, tone, numeric formatting, and skeleton                  | [kpi-card.md](kpi-card.md)     |
| `ChartCardComponent` | `<app-chart-card>` | `@invoria/ui` | Canonical `ngx-echarts` wrapper with loading skeleton, period selector, and empty placeholder | [chart-card.md](chart-card.md) |

### Financial Obligations

| Component                                  | Selector                                   | Import        | Summary                                                                           | Doc                                                                            |
| ------------------------------------------ | ------------------------------------------ | ------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `FinancialObligationListComponent`         | `<app-financial-obligation-list>`          | `@invoria/ui` | Responsive table/cards and token-driven pager for payables and receivables        | [financial-obligation-list.md](financial-obligation-list.md)                   |
| `FinancialObligationOverviewCardComponent` | `<app-financial-obligation-overview-card>` | `@invoria/ui` | Obligation details summary with party/source links, copy buttons, and audit trail | [financial-obligation-overview-card.md](financial-obligation-overview-card.md) |
| `SettleModalComponent`                     | `<app-settle-modal>`                       | `@invoria/ui` | Settlement amount modal built on `<iv-dialog>` and `<iv-number-input>`            | [settle-modal.md](settle-modal.md)                                             |
| `SettlementsTabComponent`                  | `<app-settlements-tab>`                    | `@invoria/ui` | Settlement history table with totals and empty state                              | [settlements-tab.md](settlements-tab.md)                                       |

---

## Navigation

- Back to [Docs Hub](../README.md)
- See [Primitives (`<iv-*>`)](../primitives/README.md)
