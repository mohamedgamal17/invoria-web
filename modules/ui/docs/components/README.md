# Molecules & Organisms (`<iv-*>`) — Index

Generic, layout-agnostic molecules and organisms exported from `@invoria/ui`. All components inherit shared inputs from [Shared API](../shared-api.md) and theme via [Design Tokens](../design-tokens.md).

---

## Catalog by Category

### Forms & Search

| Component                | Selector            | Import        | Summary                                                                    | Doc                                |
| ------------------------ | ------------------- | ------------- | -------------------------------------------------------------------------- | ---------------------------------- |
| `IvAutocompleteComponent`| `<iv-autocomplete>` | `@invoria/ui` | Searchable combobox supporting `remote`/`local` filtering and keyboard nav | [autocomplete.md](autocomplete.md) |

### Navigation & Flows

| Component               | Selector          | Import        | Summary                                                                  | Doc                            |
| ----------------------- | ----------------- | ------------- | ------------------------------------------------------------------------ | ------------------------------ |
| `IvBreadcrumbComponent` | `<iv-breadcrumb>` | `@invoria/ui` | Semantic `<nav><ol>` route trail with `home`, separators, and collapse   | [breadcrumb.md](breadcrumb.md) |
| `IvTabsComponent`       | `<iv-tabs>`       | `@invoria/ui` | Controlled & lazy WAI-ARIA tabs (`iv-tab-list`, `iv-tab`, `iv-tab-panel`)| [tabs.md](tabs.md)             |
| `IvStepperComponent`    | `<iv-stepper>`    | `@invoria/ui` | Interactive multi-step wizard (`iv-step`, `iv-step-panel`, `linear`)     | [stepper.md](stepper.md)       |
| `IvStepBarComponent`    | `<iv-step-bar>`   | `@invoria/ui` | Compact horizontal milestone/status indicator with optional pulse        | [step-bar.md](step-bar.md)     |
| `IvTimelineComponent`   | `<iv-timeline>`   | `@invoria/ui` | Chronological event track (`items` templates or `iv-timeline-item`)      | [timeline.md](timeline.md)     |

### Data & Pagination

| Component              | Selector         | Import        | Summary                                                                   | Doc                          |
| ---------------------- | ---------------- | ------------- | ------------------------------------------------------------------------- | ---------------------------- |
| `IvPaginatorComponent` | `<iv-paginator>` | `@invoria/ui` | Standalone pagination controls emitting `IvPaginatorPageEvent`            | [paginator.md](paginator.md) |
| `IvTableComponent`     | `<iv-table>`     | `@invoria/ui` | Generic data table with sorting, selection, templates, and lazy paging    | [table.md](table.md)         |

### Feedback & Overlays

| Component                  | Selector             | Import        | Summary                                                       | Doc                                |
| -------------------------- | -------------------- | ------------- | ------------------------------------------------------------- | ---------------------------------- |
| `IvConfirmDialogComponent` | `<iv-confirm-dialog>`| `@invoria/ui` | App-wide confirmation host backed by `IvConfirmDialogService` | [confirm-dialog.md](confirm-dialog.md) |

---

## Navigation

- Back to [Docs Hub](../README.md)
- See [Primitives (`<iv-*>`)](../primitives/README.md)
- See [Shared API](../shared-api.md)
