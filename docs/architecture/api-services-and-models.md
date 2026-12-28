# API services and models

This document defines how we structure **HTTP API services**, **domain entities**, and **request types** in Invoria Web. Follow it when adding a new backend integration or refactoring a mock service.

For broader architecture context, see [Architecture overview](./overview.md).

---

## Scope

These conventions apply to:

- Feature-scoped `*-api.service.ts` files that call the backend with `HttpClient`.
- TypeScript models under `features/<feature>/models/`.

Shared contracts live in:

- [`modules/core/src/models/api-response.ts`](../../modules/core/src/models/api-response.ts) — `ApiResponse<T>` (`result`, `isSuccess`, `error`).
- [`modules/core/src/models/paging.ts`](../../modules/core/src/models/paging.ts) — `Paging<T>`, `PagingInfo`.
- [`modules/core/src/models/entity.ts`](../../modules/core/src/models/entity.ts) — `Entity` base fields (`id`, `createdAt`, `createdBy`, audit fields).
- [`@invoria/utils` (`modules/utils/src/models/pagination.ts`)](../../modules/utils/src/models/pagination.ts) — pagination UI contracts: `DEFAULT_PAGE_SIZE`, `DEFAULT_PAGE_SIZE_OPTIONS`, `PaginatorPageEvent`, `PageState`. Feature pages must import these instead of re-declaring `[25, 50, 100, 200]`; runtime paging helpers (`pageSizeFromQuery`, `normalizePageSize`, `pageIndexFromEvent`) live in [`pagination.service.ts`](../../modules/utils/src/utils/pagination.service.ts) and take **numbers only** (parse helpers return concrete defaults: `0` for indices, `DEFAULT_PAGE_SIZE` for sizes).
- [`@invoria/utils` (`modules/utils/src/models/financial-obligation.ts`)](../../modules/utils/src/models/financial-obligation.ts) - shared payable/receivable contract: `FinancialObligation`, `FinancialObligationPartyRef`, `FinancialObligationSourceRef`.
- [`@invoria/utils` (`modules/utils/src/models/select-option.ts`)](../../modules/utils/src/models/select-option.ts) - `SelectOption<TValue>` used by filter panels; build arrays with [`buildSelectOptions`](../../modules/utils/src/utils/select-options.ts).
- `COMPACT_PAGE_SIZE` / `COMPACT_PAGE_SIZE_OPTIONS` in `@invoria/utils` (`modules/utils/src/models/pagination.ts`) - compact paging for metrics lists (`10`, `[5, 10, 20]`).

---

## Entity files (`[entityname].entity.ts`)

- **Location**: `src/app/features/<feature>/models/<entityname>.entity.ts`.
- **Shape**: `export interface <Entity> extends Entity { ... }` for resources that share base metadata with the API.
- **Wire alignment**: Property names must match **serialized JSON** from the API (typically camelCase). The same interface is used for `HttpClient` response typing when the payload matches.
- **Avoid**: Parallel “response DTO” types and manual DTO→domain mapping when the JSON shape already matches the domain model. If the server uses different names, prefer fixing server serialization (camelCase policy) so the client stays direct-typed.

Optional convenience aliases (e.g. `Pick<Entity, 'name'>` for form drafts) may live on the entity file for UI use only; **API service methods should not take these** as their primary parameters—use request types below.

**Do not** introduce feature-level barrel files in `models/` (for example a `product.ts` that only re-exports the entity or request types). Import **`*.entity.ts`** and **`*.request.ts`** directly from consumers. This keeps paths explicit and avoids duplicate “source of truth” files.

---

## Request files (`[action]-[entity].request.ts`)

- **Location**: `src/app/features/<feature>/models/`.
- **Purpose**: Describe **HTTP inputs only**—request bodies and/or query shapes—not persisted domain entities.
- **Naming**: `[action]-[entity].request.ts` (kebab-case), e.g. `create-product.request.ts`, `list-customer.request.ts`. When an entity accepts the same body for create and update, share one `<entity>-request.ts` (e.g. `customer-request.ts`) instead of separate create/update files.
- **Swagger alignment**: Use camelCase property names for request/query DTOs (e.g. body `{ name: string }`, query `skip` / `length`). The wire contract is camelCase; `swagger.v1.json` lists PascalCase names but is not the casing the API actually uses.

---

## UI filter DTO files (`[entity]-list.filters.ts`)

- **Location**: `src/app/features/<feature>/models/`.
- **Purpose**: Describe the **filter state** shared by a list page, its filter panel, and its NgRx list actions/reducer. These are UI contracts, not HTTP request bodies.
- **Naming**: `[entity]-list.filters.ts`, e.g. `orders-list.filters.ts`, `payables-list.filters.ts`.
- Keep the matching pagination fields (`page`, `pageSize`) out of this type when the slice stores them separately; the page combines filters and paging when dispatching the HTTP list request.

---

## Shared request bases

- **Location**: `modules/utils/src/requests/` (`@invoria/utils`) for cross-feature query or body fragments.
- **Example**: [`paging-query.request.ts`](../../modules/utils/src/requests/paging-query.request.ts) defines `PagingQueryRequest` (`skip`, `length`). Feature list requests **extend** it (e.g. `ListCustomerRequest extends PagingQueryRequest`).
- **Constants**: For repeated fixed queries (e.g. autocomplete fetch window), export a named constant next to the list request type (e.g. `customerSearchListRequest`).

Features may import shared contracts from `@invoria/utils` per dependency rules in [Architecture overview](./overview.md).

---

## API services (`*-api.service.ts`)

- **Injectable**: `providedIn: 'root'`.
- **HTTP**: `inject(HttpClient)`; ensure [`provideHttpClient()`](../../modules/shell/src/app/app.config.ts) is registered in `app.config.ts`.
- **Base URL**: `environment.apiUrl` from [`src/environments/environment.ts`](../../src/environments/environment.ts), normalized so paths concatenate without double slashes.
- **Method signatures**:
  - Accept **request interfaces** (`CreateXRequest`, `ListXRequest`, etc.), not ad-hoc `Pick` of entity fields.
  - Return `Observable<ApiResponse<T>>` where `T` is the domain entity, `Paging<Entity>`, or another agreed contract.
- **Helpers**: Small file-local functions for `HttpParams` or URL encoding are fine; avoid large generic “normalize any JSON” mappers.
- **Validation**: Use guards and `throwError(() => new Error(...))` before calling `http` when inputs are invalid.

---

## Components

- Construct request objects at the call site (`{ name: ... }`, `{ skip, length }`) and pass them into the API service.
- Unwrap `ApiResponse` in the UI: check `isSuccess` and `result`, and surface `error` via toasts or messages as appropriate.

---

## Exceptions

If the wire format cannot be aligned with `Entity` / domain types, **prefer changing the API** (serialization policy). Any client-side mapper should be treated as a **rare exception**, documented at the call site or in a short comment.

---

## Reference implementation

Use the **customers** feature as the canonical example:

- Service: [`src/app/features/customers/services/customers-api.service.ts`](../../src/app/features/customers/services/customers-api.service.ts)
- Models: [`src/app/features/customers/models/`](../../src/app/features/customers/models/) (`customer.entity.ts`, `customer-request.ts` for create/update, `list-customer.request.ts`)

The **products** feature follows the same layout: entity and requests only (e.g. [`product.entity.ts`](../../src/app/features/products/models/product.entity.ts), `create-product.request.ts`, `list-product.request.ts`), with no aggregating `models/product.ts` barrel.
