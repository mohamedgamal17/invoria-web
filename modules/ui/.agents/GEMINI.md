# @invoria/ui — AI Agent Rules

## Module Purpose

Presentational component library and design system building blocks (`<iv-*>` primitives and `<app-*>` feature composite components).

## Allowed Dependencies

- `@invoria/core`, `@invoria/utils`
- `@angular/core`, `@angular/common`, `@angular/forms`, `@angular/router`
- `primeng/*`, `@primeuix/themes`, `primeicons`
- `lucide-angular`, `ngx-echarts`, `echarts`, `rxjs`

## Strict Restrictions

- NEVER import any feature module (`@invoria/customers`, `@invoria/sales`, etc.) or `@invoria/event-bus`.
- NEVER inject feature API services, Router, or ActivatedRoute. Communication must strictly use `input()`, `output()`, and `model()`.
- NEVER use hardcoded hex/rgb colors or raw Tailwind color palette hues (e.g. `bg-red-500`). Use semantic tokens only (`--iv-*` in primitive SCSS, or `bg-surface`, `text-foreground`, `text-success`, `text-danger`, etc.).
- ALWAYS use external templates (`templateUrl: './<name>.component.html'`). Inline `template:` is forbidden.

## Documentation & Component Discovery

- **Library overview:** [../README.md](../README.md)
- **Full component lookup hub:** [../docs/README.md](../docs/README.md)
- **Shared inherited I/O & types:** [../docs/shared-api.md](../docs/shared-api.md) (`IvBaseComponent`, `IvBaseInteractiveComponent`, `IvBaseFormControl`, `IvBaseInputDirective`, `IvBaseOverlayComponent`)
- **Design tokens guide:** [../docs/design-tokens.md](../docs/design-tokens.md)
- **Primitives (`<iv-*>`):** [../docs/primitives/README.md](../docs/primitives/README.md)
- **Molecules & Organisms (`<iv-*>`):** [../docs/components/README.md](../docs/components/README.md)
- **Legacy composite widgets (`<app-*>`):** [../docs/composite/README.md](../docs/composite/README.md)

### Authoring & Docs Maintenance Practice

1. Always export public components, services, and types from [`../src/index.ts`](../src/index.ts) and consume them via `@invoria/ui` (never deep-import internal files).
2. Every new `<iv-*>` primitive must extend the appropriate `IvBase*` directive from `src/common/` and define scoped `:host` tokens in `*.tokens.scss` referencing `--iv-*` tokens from `src/styles/tokens.css`.
3. Whenever adding, modifying, or removing a component's inputs, outputs, models, or slots, update its doc under `docs/primitives/` or `docs/composite/` and the matching index (`docs/README.md` + category `README.md`) in the same PR.
