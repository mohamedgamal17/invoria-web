---
name: eliminate-redundancy
description: Use when identifying and eliminating duplicated code, repeated UI primitives, or redundant constants across Invoria Web — consolidates shared logic into @invoria/ui, @invoria/utils, and feature-owned shared modules following the shared-before-duplicate principle.
---

# Skill: Eliminating Redundant Code

This skill guides the discovery and elimination of code duplication across Invoria Web features.

## Step 1: Inspect Existing Shared Modules
Before extracting or building anything new, inspect the shared modules:
- **UI Components** (`@invoria/ui` — `modules/ui/src/`): `<iv-chart-card>`, `<iv-stat-card>`, `<iv-skeleton>`, `<iv-page-header>`, `<iv-empty-state>`, `<iv-step-bar>`, `<iv-autocomplete>`, `<iv-confirm-dialog>` + `IvConfirmDialogService`.
- **Feature-owned shared widgets**: `modules/management-ui/src/shared/name-filter-panel/`, `modules/management-ui/src/shared/report-period-filter-panel/`, `modules/financial/src/components/` (settle modal, settlements tab, financial obligation list/overview card).
- **Constants & Models** (`@invoria/utils` — `modules/utils/src/`): `pagination.ts` (`DEFAULT_PAGE_SIZE`, `DEFAULT_PAGE_SIZE_OPTIONS`), `currency.ts` (`DEFAULT_CURRENCY_CODE`), `debounce.ts` (`SEARCH_DEBOUNCE_MS`), `async-request-state.ts`.
- **Utilities** (`@invoria/utils`): `format.ts` (`formatCurrency`, `formatNumber`), `pagination.service.ts`.
- **Request Bases** (`@invoria/utils`): `paging-query.request.ts`.

## Step 2: Identify Duplicate Patterns
- Duplicate loading skeletons, table layouts, or KPI tiles in feature components.
- Inlined currency formatting (`new Intl.NumberFormat()`) or hardcoded `'EGP'`/`'USD'` strings.
- Re-declared paging options (`[25, 50, 100, 200]`) or debounce constants (`300`).
- Re-declared paging request fields (`skip`, `length`) instead of extending `PagingQueryRequest`.
- Aggregating barrel files in `models/` (e.g. `product.ts` that only re-exports types).
- Separate `create-*`/`update-*` request types with identical fields instead of one shared `<entity>-request.ts`.

## Step 3: Consolidate to Shared Modules & Update Consumers
1. Extract duplicate logic to `@invoria/ui` (`modules/ui/src/`), `@invoria/utils` (`modules/utils/src/`), `modules/management-ui/src/shared/`, or the owning shared feature module (`modules/financial/src/components/`).
2. Update all consuming features to import from the shared barrel/path.
3. Remove redundant feature-local files, including duplicate create/update request types when one shared `<entity>-request.ts` covers both.
4. Verify that no circular imports or cross-feature leaks were created.

## Step 4: Verification
```bash
npx tsc --noEmit -p tsconfig.app.json
ng test
npx prettier --write <touched-files>
```
