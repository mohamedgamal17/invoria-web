# @invoria/inventory

Inventory domain module managing product batches, stock tracking, and batch mutations. Built on composable `@invoria/ui` primitives (`<iv-*>`) with Lucide icons and semantic design tokens.

## Components

- `ProductBatchesPanelComponent`: Presentational panel combining `<iv-toolbar>` (with a total-count `<iv-tag>` pill), `BatchListComponent`, and a modal `<iv-dialog>` wrapping `BatchFormComponent`.
- `BatchFormComponent`: Reactive form built with `<iv-label>`, `<iv-number-input>`, `<iv-alert>`, `<iv-divider>`, `<iv-button>`, and a live estimated batch value preview (`formatCurrency`) for creating or updating a batch (`quantity`, `purchasePrice`).
- `BatchListComponent`: Responsive batch list built with composable `<iv-table>`, `<iv-progress-bar>` availability indicator, `<iv-tag>`, `<iv-card>` (mobile), `<iv-skeleton>`, `<iv-empty-state>`, and `<iv-paginator>` with shared `<ng-template>` blocks for empty state and pagination.

## Services & Models

- `BatchesApiService`: API endpoints for listing, creating, and updating batches (`/batches`).
- `Batch`: Entity representing a discrete inventory batch (`productId`, `quantity`, `reservedQuantity`, `state`, `purchasePrice`).
