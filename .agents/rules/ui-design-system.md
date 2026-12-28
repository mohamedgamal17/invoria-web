# UI Design System & Component Guidelines

This rule defines UI component selection, styling conventions, design tokens, and shared primitives for **Invoria Web**.

---

## 1. PrimeNG First Strategy

Always prefer PrimeNG 21 components or `@invoria/ui` primitives over custom HTML/CSS:

- **Tables & Lists**: `<iv-table>` / PrimeNG `p-table` on desktop, cards/list primitives on mobile.
- **Dialogs & Drawers**: `<iv-dialog>`, `<iv-confirm-dialog>`, or PrimeNG `p-dialog`/`p-drawer`. Never roll custom overlay logic.
- **Form Controls**: `<iv-text-input>`, `<iv-number-input>`, `<iv-select>`, `<iv-autocomplete>`, `<iv-checkbox>`, `<iv-radio-group>`, or PrimeNG inputs.
- **Buttons**: `<iv-button>` or PrimeNG `p-button` with standard variants/severities. Never use unstyled native `<button>`.
- **Badges & Tags**: `<iv-tag>` or PrimeNG `p-tag` with semantic tones.
- **Feedback & Notifications**: `<iv-toast>` / `IvToastService` or PrimeNG toast/message components.
- **Theming**: PrimeNG is styled via the custom `AuraInvoria` preset (`modules/shell/src/styles/primeng/aura.preset.ts`); `@invoria/ui` uses `--iv-*` tokens. Both respect dark mode via the `.dark` class.

---

## 2. Tailwind CSS v4 & Semantic Design Tokens

Invoria Web uses Tailwind CSS 4 with a CSS-first configuration:

- Core tokens live in `src/styles/tokens.css` (CSS variables for light and dark themes).
- `@theme` mapping lives in `src/styles.css`.

### Semantic Tokens vs. Palette Hues

- **Rule**: Use semantic tokens exclusively for layout, typography, borders, backgrounds, and status indications.
- **Prohibition on Raw Palette Hues**: Never use Tailwind color palette names (`emerald`, `amber`, `red`, `blue`, `slate`) in component markup or styles.

| Semantic Class                   | Usage                               | Prohibited Equivalent              |
| -------------------------------- | ----------------------------------- | ---------------------------------- |
| `bg-surface` / `text-foreground` | Main container and card backgrounds | `bg-white`, `text-gray-900`        |
| `bg-surface-2`                   | Secondary cards, subtle panels      | `bg-gray-50`, `bg-slate-100`       |
| `border-border`                  | Component borders and dividers      | `border-gray-200`                  |
| `text-muted-foreground`          | Secondary or helper text            | `text-gray-500`                    |
| `text-primary` / `bg-primary`    | Primary brand accent and actions    | `text-blue-600`, `bg-blue-600`     |
| `text-success` / `bg-success`    | Positive state, completed badges    | `text-emerald-600`, `bg-green-500` |
| `text-warning` / `bg-warning`    | Pending, review required            | `text-amber-600`, `bg-yellow-500`  |
| `text-danger` / `bg-danger`      | Failed, error, destructive action   | `text-red-600`, `bg-red-500`       |

### CSS Animations & Component Styles

- Keep component-scoped styles empty or minimal (`styles: []`).
- Shared animations (such as `.pulse-beat`) reside centrally in `src/styles.css`. Do not declare `@keyframes` in component stylesheets.

---

## 3. Shared UI Components (`@invoria/ui` & Feature-Owned Shared Widgets)

Before creating markup for a feature component, inspect and reuse `@invoria/ui` and the feature-owned shared modules:

| Component Selector                       | Location                                                       | Purpose & Props                                                                                     |
| ---------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `<iv-chart-card>`                        | `modules/ui/src/chart-card/` (`@invoria/ui`)                   | The only ECharts wrapper in the application. Composable header/actions/empty; options, loading, height. |
| `<iv-stat-card>`                         | `modules/ui/src/stat-card/` (`@invoria/ui`)                    | KPI metrics tile with `tone` (`neutral`, `primary`, `success`, `warning`, `danger`).                |
| `<iv-skeleton>`                          | `modules/ui/src/skeleton/` (`@invoria/ui`)                     | Composable loading placeholder (`rect`, `circle`, `text`).                                          |
| `<iv-page-header>`                       | `modules/ui/src/page-header/` (`@invoria/ui`)                  | Composable header container (breadcrumb, eyebrow, title, description, actions).                     |
| `<iv-empty-state>`                       | `modules/ui/src/empty-state/` (`@invoria/ui`)                  | Shared empty state with media, title, description, and projected actions.                           |
| `<iv-step-bar>` / `<iv-stepper>`         | `modules/ui/src/stepper/` (`@invoria/ui`)                      | Progress timeline for orders/returns and interactive multi-step wizards.                            |
| `<iv-autocomplete>`                      | `modules/ui/src/forms/autocomplete/` (`@invoria/ui`)           | CVA typeahead search component with remote/local filtering.                                         |
| `<iv-confirm-dialog>`                    | `modules/ui/src/confirm-dialog/` (`@invoria/ui`)               | Host component for application-wide confirmation dialogs (`IvConfirmDialogService`).                |
| `<app-name-filter-panel>`                | `modules/management-ui/src/shared/name-filter-panel/`          | Debounced text filter panel emitting `filtersChange` and `clearFilters`.                            |
| `<app-report-period-filter-panel>`       | `modules/management-ui/src/shared/report-period-filter-panel/` | Shared report-period selector for metrics pages.                                                    |
| `<app-settle-modal>`                     | `modules/financial/src/components/settle-modal/`               | Modal dialog for payable and receivable settlement.                                                 |
| `<app-financial-obligation-list>`        | `modules/financial/src/components/financial-obligation-list/`  | Shared payable/receivable paged list over `FinancialObligation`.                                    |
| `<app-financial-obligation-overview-card>` | `modules/financial/src/components/financial-obligation-overview-card/` | Shared payable/receivable overview card.                                                   |
| `<app-settlements-tab>`                  | `modules/financial/src/components/settlements-tab/`            | Payable/receivable settlements tab.                                                                 |

---

## 4. ECharts & Data Visualization Standards

- **Libraries**: `echarts` (^6.1.0) and `ngx-echarts` (^21.0.0).
- **Registration**: Registered once globally in `modules/shell/src/app/app.config.ts` via `provideEchartsCore({ echarts })` with tree-shaken components. Never add per-component providers.
- **Prohibitions**: Do not introduce `primeng/chart` or `Chart.js`.
- **Card Wrapper**: Always wrap charts with `<iv-chart-card>` and compose its header/actions/empty slots.
- **Presets**: Import `ECHARTS_PALETTE` and `ECHARTS_GRID_COMPACT` from `@invoria/utils` (`modules/utils/src/charts/echarts-presets.ts`). Never hardcode raw hex values in options.

---

## 5. Currency, Numbers & Formatting

- **Currency Code**: `DEFAULT_CURRENCY_CODE = 'EGP'` from `@invoria/utils` (`modules/utils/src/models/currency.ts`). Never hardcode `'USD'` or `'EGP'` string literals.
- **Formatting Utilities**: Use `formatCurrency(amount)` and `formatNumber(value)` from `@invoria/utils` (`modules/utils/src/utils/format.ts`).
- **Component Field Exposure**: Expose formatting functions as `readonly formatCurrency = formatCurrency;` in component classes for template consumption. Never create ad-hoc `Intl.NumberFormat` instances in components.
- **Paging Defaults**: Import `DEFAULT_PAGE_SIZE` (25) and `DEFAULT_PAGE_SIZE_OPTIONS` (`[25, 50, 100, 200]`) from `@invoria/utils`.
