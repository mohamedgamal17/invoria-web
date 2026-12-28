# Component design rules

These rules describe **conventions for smart vs presentational components**, URL-driven list state, state patterns, and API boundaries.

**Two state patterns exist; the developer chooses per page by complexity** (see [overview.md §5](./overview.md#5-state-management)):

- **Signals-based pages** (`rxResource` + `linkedSignal`, component-local state) — §9 — orders/suppliers reference.
- **NgRx feature store modules** (URL adapter effects, `AsyncRequestState`, mutation-synced lists) — §2–3 — **customers** reference.

[§2–§8](#2-smart-page-customerspagecomponent) document the NgRx pattern; [§9](#9-signals-based-smart-pages-orderssuppliers-reference) documents the signals-based pattern. List UI conventions (row actions, `page`/`pageSize` query contract) are in [frontend-list-conventions.md](../guides/frontend-list-conventions.md).

It complements [api-services-and-models.md](./api-services-and-models.md) for HTTP types (`ApiResponse`, `Paging`, `Entity`), request naming, and service structure.

---

## 1. Feature layout

- **`pages/`** — Smart container (e.g. `customers-page`): store selector mapping, URL write glue, navigation. No data fetching, no local async state.
- **`components/`** — Presentational UI: list/table, detail panels, tabs, dialogs. No feature service injection, no `Router`, no `MessageService`. Design-system primitives and composable molecules live in `@invoria/ui` (`modules/ui`); feature-owned shared widgets live in `modules/financial/src/components/` and `modules/management-ui/src/shared/`.
- **`utils/`** — Feature-local pure helpers (e.g. payables hydration); promote to `shared/utils` when a second feature needs them.
- **`services/`** — `CustomersApiService`: `HttpClient` only, returns `Observable<ApiResponse<...>>`. Only effects inject it, never pages directly.
- **`models/`** — `*.entity.ts` for domain types; `*.request.ts` for list/body shapes.
- **`store/`** — One state module per page/usage, each self-contained: `actions.ts`, `reducer.ts`, `selectors.ts`, `effects.ts`, plus a separate `<feature>-url/` adapter effect folder when the URL drives the state (see [§3](#3-ngrx-feature-store-modules-customers-reference)).
- **Standalone** components only; explicit `imports` in `@Component`.
- **External templates only**: every production component keeps its markup in a sibling
  `<name>.component.html` referenced via `templateUrl: './<name>.component.html'`.
  Never use the inline `template:` decorator property in production code — the only
  allowed exception is throwaway stubs inside spec files (e.g. `template: ''` used to
  satisfy a host-wrapper `@Component` in a test).

---

## 2. Smart page (`CustomersPageComponent`)

### Scope: glue only

The smart page owns **no business state**. It maps NgRx selectors to signals, writes the URL, and navigates.

### Dependency injection and fields

- Inject **`Store`** plus `Router` / `ActivatedRoute` (for URL writes) and **`PaginationService`** (page-size validation + paginator-event math). No API service, no `MessageService`, no `rxResource`.
- Map state with **`this.store.selectSignal(selector)`** into **`readonly`** fields whose names follow the state, not the transport: **`customers`**, **`paging`**, **`listLoading`**, **`pageIndex`**, **`pageSize`**, **`nameFilter`**, **`first`**.
- Use **`untracked(this.signal)`** inside event handlers when reading the previous value (avoids signal-reactivity side effects).

### URL contract: component writes, store reads

- The component is the **URL write adapter**: user intents (`onPageChange`, `onFiltersChange`, `onClearFilters`) validate/no-op against `untracked()` state and then **`router.navigate`** with `queryParamsHandling: 'merge'`:
  - Page change → `{ page: pageIndex + 1, pageSize }`; manual page changes also **`window.scrollTo({ top: 0, behavior: 'smooth' })`**.
  - Filter change → `{ q: name || null, page: 1 }`; clear → `{ q: null, page: 1 }`; skip navigation when the normalized value already matches the current state.
- The **store reads the URL** (see [§3](#3-ngrx-feature-store-modules-customers-reference)); the reducers no-op identical values, so the component's `merge` writes round-tripping through `ROUTER_NAVIGATED` are harmless.
- Nothing in the component reads `route.queryParamMap` — keep names free of "...FromRoute"/"...FromUrl"-style transport wording.

### Error presentation

- Errors flow through the reducers' **`AsyncRequestState`** fragment and the **global `AppErrorEffects`** (`APP_ERROR_ACTIONS.apiError` → toast + error-route navigation). The page does **not** provide a scoped `MessageService`; a single root-provided `MessageService` + `p-toast` in the template are shared feature-wide.

### Imports and helpers

- Prefer import order: **Angular** → **RxJS** → **third-party (PrimeNG, NgRx)** → **app** paths (`core`, `shared`, feature `services` / `models` / `components` / `store`).

---

## 3. NgRx feature store modules (Customers reference)

Follows `core/` `provideStore`/`provideRouterStore` plus **route-scoped state**: each feature's data slices are provided in `customers.routes.ts` via `provideState(FEATURE_KEY, reducer)` / `provideEffects(...)` on the owning route entry. Each module folder under `features/customers/store/` contains:

### Naming

- Folder `store/<feature-key-kebab>/` with files `<feature-key-kebab>.actions.ts` / `.reducer.ts` / `.selectors.ts` / `.effects.ts`.
- **`FEATURE_KEY`** = camelCase (`customersList`, `customerDetails`, `customerDetailsOrders`); actions grouped in one **`<FEATURE>_ACTIONS`** object (`as const`) with source labels `'[<Feature> <Area>] <Action>'`.
- State fields carry **selector-friendly** names; selectors exported as **`xSelectors`** objects including derived ones: `selectIsLoading` (from `request.status`), `selectPaging` (`info ?? EMPTY_PAGING_INFO`), `selectFirst` (`pageIndex * pageSize`).

### Reducer conventions

- State embeds the shared **`AsyncRequestState`** fragment (`status` / `error` / `failureNonce`) via `shared/models/async-request-state.ts` helpers (`startLoading`, `applyFailure`); failures also clear list data and the **`fetchedQuery`** so the same query is re-triggerable.
- **Paging + filters**: user/URL events write plain values; a single internal trigger (`loadCustomers`) goes through a normalized **`fetchedQuery`** identity — identical queries no-op (page stays put), so duplicate triggers never refetch (see `customer-details-orders` for the canonical funnel).
- URL application actions (`setQueryFromUrl`) normalize values inside the reducer (trim filters) and no-op when nothing changes.

### Effects conventions

- **Data-only**: `prepareFetch` funnel → `loadCustomers`; the fetch effect consumes `withLatestFrom(state)`, filters on `request.status === Loading`, dedupes by **state identity** (`distinctUntilChanged`, since no-op passes keep references), and `switchMap`s so a superseding query cancels the in-flight one.
- Success/failure branch on `res.isSuccess` with `mergeMap`; both the mapped failure and `catchError` emit **`<ACTIONS>.loadXFailure({ error })` + `APP_ERROR_ACTIONS.apiError({ error })`** — the global `AppErrorEffects` owns toasts/navigation.

### URL adapter (`store/<feature>-url/<feature>-url.effects.ts`)

- Listens for **`routerNavigatedAction`** from `@ngrx/router-store` (`RouterState.Minimal`; root wiring in `app.config.ts`), gates on the owning route (e.g. URL pattern `/^\/customers(?:[?#]|$)/` for the list, `routeParams.id` presence for details), then dispatches `setQueryFromUrl` actions built via **`PaginationService`** parse helpers.
- All normalization (1-based `page` → 0-based index, page-size option validation, trimming) lives in the parse helpers/reducer — never in the page component.

---

## 4. Presentational components

### `CustomerListComponent`

- Use **`input()`** and **`output()`** only; **no** `CustomersApiService` or router.
- Pass **`customers`**, **`loading`**, **`totalRecords`**, pagination inputs, and handle **`pageChange`** / **`editCustomer`** / **`deleteCustomer`** in the parent.

### Form components

- A create/edit form is a feature **page** (`customer-form-page`, `order-form-page`, `purchase-order-form-page`) plus a presentational form component; the page owns the API calls, search caches, and success navigation.
- The form component uses **`input()`** / **`output()`** only: it builds a typed `FormGroup` from an `initial…` input and emits a plain payload (`output<T>()`, e.g. `OrderFormSubmitEvent`) — never the `FormGroup` itself.
- **Submit path:** **`(ngSubmit)="onSubmit($event)"`** with **`event.preventDefault()`**, guard client-side validation inline, then emit; primary action uses **`type="button"`** + `(onClick)` so one user action cannot double-fire submit.
- Normalize the payload in the form component (e.g. numeric coercion, `FormArray` → domain array) so the page receives already-valid data.

### Shared primitives instead of per-feature copies

Before adding markup to a feature `components/`, check `@invoria/ui` and the feature-owned shared modules. The shared set today:

| Primitive / Component                     | Location                                                                      | Use it for                                                                                                     |
| ----------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `<iv-skeleton>`                           | `@invoria/ui`                                                                 | Any list/table/card/details loading placeholder (`rect`, `circle`, `text`; compose for multi-row layouts).     |
| `<app-name-filter-panel>`                 | `modules/management-ui/src/shared/name-filter-panel/`                         | Single `name` filter on list pages (debounced, `NameListFilters`); pass `label` + `inputId`.                   |
| `<iv-stepper>` / `<iv-step-bar>`          | `@invoria/ui`                                                                 | Interactive wizards (`<iv-stepper>`) and compact progress timelines (`<iv-step-bar>`; orders/returns wrappers). |
| `<app-settle-modal>`                      | `@invoria/financial/components/settle-modal/`                                 | Payable/receivable settlement dialog.                                                                          |
| `<iv-stat-card>`                          | `@invoria/ui`                                                                 | KPI tiles (`tone` = `neutral` \| `primary` \| `success` \| `warning` \| `danger`, semantic tokens only).      |
| `<iv-chart-card>`                         | `@invoria/ui`                                                                 | Every chart (see the `charts` skill).                                                                          |
| `<iv-page-header>`                        | `@invoria/ui`                                                                 | Page header shell with projected breadcrumb/eyebrow/title/description/actions.                                 |
| `<iv-empty-state>`                        | `@invoria/ui`                                                                 | Shared empty state with media, title, description, and actions.                                                |
| `<app-financial-obligation-overview-card>`| `@invoria/financial/components/financial-obligation-overview-card/`           | Payable/receivable overview card (party/source links, status, amounts, audit trail).                           |
| `<app-financial-obligation-list>`         | `@invoria/financial/components/financial-obligation-list/`                    | Payable/receivable paged list (mobile cards + desktop table) over `FinancialObligation`.                       |
| `<app-report-period-filter-panel>`        | `modules/management-ui/src/shared/report-period-filter-panel/`                | Shared report-period selector (`ReportPeriodFilters`) for metrics pages.                                       |
| `<iv-confirm-dialog>` + `IvConfirmDialogService` | `@invoria/ui`                                                          | App-wide confirmations.                                                                                        |

If a second feature needs the same markup, extract a composable `@invoria/ui` primitive or a feature-owned shared widget — do not copy.

### Shared form controls

- Custom form controls implement **`ControlValueAccessor`** and are consumed with **`formControlName`** / **`[formControl]`** inside a `FormGroup`. Today those are the `<iv-*>` form controls from `@invoria/ui` (for example `<iv-autocomplete>`, `<iv-text-input>`, `<iv-number-input>`, `<iv-select>`). `<iv-autocomplete>` is presentational: suggestions arrive via inputs, typing/open is delegated through the search output, and the **page** owns debounce, API calls, and the search cache.
- Keep a two-way `model()` only where a non-reactive consumer needs it; CVA callbacks (`onChange` / `onTouched`) drive the form, while `writeValue` keeps the model/UI in sync.
- Never mix `ngModel` with `formControlName` in the same form. Dynamic collections are `FormArray<FormGroup<...>>`; row controls bind with `[formControl]` when a component (e.g. `p-table`) renders the rows.
- The owning page injects the typed API services (documented cross-feature exceptions) and passes plain search results down — a form component never calls an API.
- **Skeleton**: shared `<iv-skeleton>`; parent drives **`loading`** from in-flight request state (`selectIsLoading`-derived `listLoading`, or `rxResource().isLoading()`), never from stale local patches.

---

## 5. API service (`CustomersApiService`)

- **`inject(HttpClient)`**; build **`baseUrl`** from **`environment.apiUrl`**.
- Expose methods returning **`Observable<ApiResponse<...>>`**.
- Use a small feature-local helper for **`HttpParams`** (e.g. **`skip`** / **`length`** for list).
- Validate obvious bad input with **`throwError`** before calling HTTP where appropriate.
- Pages **never** inject API services for their own list flows — only state-module effects or the page owning that flow do. (Exceptions are the feature cross-imports documented in [overview.md §7](./overview.md#7-dependency-rules), which allow typed API services for autocomplete/report flows and read-only enrichment in the owning page/effect.)

---

## 6. Models

- **`customer.entity.ts`**: domain interface extending **`Entity`** from `core`.
- **`customer-request.ts`** (shared create/update body), **`list-customer.request.ts`**: request/query shapes aligned with the API (camelCase property names).
- At call sites, use **`satisfies`** on request object literals so literals stay type-checked against the request type.

---

## 7. File reference

| Role                      | Path                                                                                                                  |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Smart page                | `src/app/features/customers/pages/customers-page/customers-page.component.ts`                                         |
| Page template             | `src/app/features/customers/pages/customers-page/customers-page.component.html`                                       |
| List store module         | `src/app/features/customers/store/customers-list/`                                                                    |
| List URL adapter          | `src/app/features/customers/store/customers-list-url/customers-list-url.effects.ts`                                   |
| Details store modules     | `src/app/features/customers/store/customer-details/`, `store/customer-details-orders/`, `store/customer-details-url/` |
| Feature route wiring      | `src/app/features/customers/customers.routes.ts`                                                                      |
| List UI                   | `src/app/features/customers/components/customer-list/`                                                                |
| Filter panel              | `modules/management-ui/src/shared/name-filter-panel/name-filter-panel.component.ts` (shared)                         |
| Create/edit form          | `src/app/features/customers/pages/customer-form-page/` (page owns the form + submit)                                  |
| Loading skeleton          | `modules/ui/src/skeleton/skeleton.component.ts` (`<iv-skeleton>`, shared)                                            |
| API                       | `src/app/features/customers/services/customers-api.service.ts`                                                        |
| Models                    | `src/app/features/customers/models/`                                                                                  |
| Global error presentation | `modules/utils/src/store/app-error.effects.ts` (`@invoria/utils`)                                                     |

---

## 8. Identifier naming

- **No single-character identifiers** — every variable, parameter, function, and method name is at least 2 characters and describes its **role**, not its type. This applies to **all** arrow-callback parameters (`.map`, `.filter`, `.find`, `.some`, `subscribe({ next, error })`, comparators) in pages, components, services, effects, reducers, and specs — short scopes are not an excuse.
- Role vocabulary (canonical examples): `paramMap`, `query`/`nameFilter`/`tabQuery` (search text), `pageNumber`, `pageIndex`/`itemIndex`/`index` (iteration), `value` (guarded values; type guards keep the param name: `(value): value is X`), `error`/`err` (error callbacks; `err` when an outer `error` variable exists), `attempt` (retry loops), `snapshotItem`, `left`/`right` (comparators), `fixture` (tests), `point`/`date` (chart data).
- **Only exemptions**: `_` unused placeholder, generic type parameters `T`/`E`, and **string/URL keys** named `q` (e.g. `paramMap.get('q')`, `queryParams: { q: null }`) which mirror the URL contract and must not be renamed.
- Full detail + self-audit scan commands: [`.agents/skills/ts-naming-conventions/SKILL.md`](../../.agents/skills/ts-naming-conventions/SKILL.md).

---

## 9. Signals-based smart pages (orders/suppliers reference)

Simple pages keep state **component-local** — no NgRx slice, no store injection:

- **Fetch chain**: `toSignal(route.queryParamMap, { initialValue })` → `computed(listRequest)` → **`rxResource`** → **`linkedSignal`** for display state.
- **Page size**: defaults/options import from [`@invoria/utils`](../../modules/utils/src/models/pagination.ts) (`DEFAULT_PAGE_SIZE`, `DEFAULT_PAGE_SIZE_OPTIONS`) — never re-declare `[25, 50, 100, 200]`; 1-based `?page=` validated, fallback to default.
- **Filters**: debounced using `SEARCH_DEBOUNCE_MS` from [`@invoria/utils`](../../modules/utils/src/models/debounce.ts) — never re-declare a local `*_DEBOUNCE_MS` constant; the list/filter components emit `filtersChange` / `clearFilters`.
- **Primary row action**: **View** (desktop table) / **View Details** (mobile cards) — [frontend-list-conventions.md](../guides/frontend-list-conventions.md).
- **Errors**: `presentApiError()` from `core/http`; toasts via a **scoped `MessageService`** (`providers: [MessageService]` on the page component).
- **Mutations**: navigate with `queryParamsHandling: 'merge'`; `window.scrollTo({ top: 0, behavior: 'smooth' })` on manual page change.
- **Escalation rule**: when a page needs state shared across pages, silent create/update sync into a paged list, or duplicate-cancel fetch funnels — move it to the NgRx pattern ([§2–3](#2-smart-page-customerspagecomponent)) plus the `ngrx-page-state` / `ngrx-list-mutations` skills.

Reference implementations: [`orders-page`](../../src/app/features/orders/pages/orders-page/orders-page.component.ts), [`suppliers-page`](../../src/app/features/suppliers/pages/suppliers-page/suppliers-page.component.ts).

---

## 10. Confirmation dialogs (shared `IvConfirmDialogService`)

Every destructive or state-changing confirmation goes through the shared confirm-dialog module — components never provide `ConfirmationService` or render `<p-confirmDialog>` themselves:

- **Host**: a single `<iv-confirm-dialog />` in `modules/shell/src/app/app.html` ([`confirm-dialog.component.ts`](../../modules/ui/src/confirm-dialog/confirm-dialog.component.ts)) is the app-wide dialog, built on `<iv-dialog>`/`<iv-button>` with zero PrimeNG dependencies. No `ConfirmationService` provider is needed. The host applies the app-standard dialog behavior: explicit accept/reject choice only — no Escape shortcut, close icon, or click-outside dismissal — and focus starts on the reject button so a hurried Enter cancels.
- **API**: inject **`IvConfirmDialogService`** ([`confirm-dialog.service.ts`](../../modules/ui/src/confirm-dialog/confirm-dialog.service.ts)) from `@invoria/ui` and call `confirm({ header, message, severity?, acceptLabel?, rejectLabel?, icon? })`, which resolves an **`Observable<boolean>`** — `true` on accept, `false` on reject or dismissal. Subscribe in the component; no `accept`/`reject` callbacks.
- **Defaults live in the service/host, not call sites**: default icon `AlertTriangle` (Lucide `IvIcon`), accept label `Confirm`, reject label `Cancel`. For destructive actions pass **`severity: 'danger'`** plus an explicit **`acceptLabel`** (e.g. `'Delete'`).
- **Specs**: stub the shared service — `{ provide: IvConfirmDialogService, useValue: { confirm: vi.fn().mockReturnValue(of(true)) } }` — never the raw `ConfirmationService`.

Reference implementation: [`product-details-page.deleteProduct()`](../../modules/management-ui/src/pages/catalog/product-details-page/product-details-page.component.ts).
