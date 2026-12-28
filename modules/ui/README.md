# `@invoria/ui`

Shared standalone Angular 21 UI component library for Invoria Web.

It provides two complementary layers:

1. **Design-System Primitives (`<iv-*>`)** — Token-driven, zero-external-UI-dependency building blocks (`iv-button`, `iv-card`, `iv-dialog`, `iv-text-input`, `iv-number-input`, `iv-select`, `iv-label`, `iv-float-label`, `iv-list`, `iv-tree`, `iv-menu`, `iv-navigation-menu`, `iv-sidebar`, `iv-overlay`, etc.).
2. **Molecules & Organisms (`<iv-*>`)** — Composable, app-ready components built on the primitives (`iv-table`, `iv-paginator`, `iv-autocomplete`, `iv-chart-card`, `iv-stat-card`, `iv-page-header`, `iv-empty-state`, `iv-filter-panel`, `iv-toolbar`, `iv-confirm-dialog`, etc.).

---

## How the Library Works

- **Signals-first & `OnPush`**: Every component is standalone, uses `ChangeDetectionStrategy.OnPush`, and exposes reactive Angular Signal APIs (`input()`, `output()`, `model()`).
- **Shared Base Hierarchy (`src/common/`)**: All `iv-*` primitives extend a small directive chain (`IvBaseComponent` → `IvBaseInteractiveComponent` → `IvBaseFormControl` / `IvBaseOverlayComponent`, plus `IvBaseInputDirective`) so common inputs (`disabled`, `loading`, `size`, `styleClass`, `ariaLabel`, `domId`) and native/lifecycle events behave consistently. See [Shared API](docs/shared-api.md).
- **Two-Layer Design Tokens (`src/styles/tokens.css`)**: Global `--iv-*` CSS variables proxy active app theme tokens (`--c-*`, `--r-*`, `--m-*`) with standalone light/dark fallbacks, while each primitive exposes scoped `--iv-*` host tokens (`*.tokens.scss`) for clean local customization. See [Design Tokens](docs/design-tokens.md).
- **Reactive & Template-Driven Forms**: `iv-text-input`, `iv-number-input`, `iv-select`, `iv-autocomplete`, `iv-checkbox`, and `iv-radio-group` implement `ControlValueAccessor`, working seamlessly with `formControlName`, `[formControl]`, `[(value)]`, or `[(selected)]`.
- **Portal & Stack Overlays**: `iv-overlay`, `iv-overlay-panel`, `iv-dialog`, `iv-menu`, and `iv-select` portal content to `document.body` while open, coordinate Escape/outside-click topmost-first via `IvOverlayStackService`, and lock body scroll safely via reference counting.
- **Context-Aware Composition**: `iv-sidebar` (`IV_SIDEBAR_CONTEXT`) and `iv-navigation-menu` (`IV_NAVIGATION_MENU_CONTEXT`) share layout/collapse state with nested items (`iv-sidebar-section`, `iv-tree-item`, `iv-navigation-item`) so collapsed rails automatically render tooltips and flyout submenus.

---

## Quick Start

Import components and types directly from the public package barrel `@invoria/ui`:

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Plus } from 'lucide-angular';
import { IvButtonComponent, IvCardComponent, IvTextInputComponent } from '@invoria/ui';

@Component({
  selector: 'app-quick-example',
  standalone: true,
  imports: [IvButtonComponent, IvCardComponent, IvTextInputComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <iv-card variant="outlined" padding="lg">
      <div ivCardHeader>Create Tag</div>
      <iv-text-input [(value)]="tagName" placeholder="Enter tag name..." [clearable]="true" />
      <div ivCardFooter>
        <iv-button [icon]="plusIcon" text="Add Tag" (click)="saveTag()" />
      </div>
    </iv-card>
  `,
})
export class QuickExampleComponent {
  readonly plusIcon = Plus;
  readonly tagName = signal('');

  saveTag(): void {
    console.log(this.tagName());
  }
}
```

> Make sure `modules/ui/src/styles/tokens.css` is imported once in your app's global stylesheet (already configured in `modules/shell/src/styles.css`).

---

## Documentation Navigation

| Guide                                                  | Purpose                                                                      |
| ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| [docs/README.md](docs/README.md)                       | Full documentation hub & fast selector/class lookup table for humans and AI  |
| [docs/getting-started.md](docs/getting-started.md)     | Installation, barrel imports, styles setup, icons, forms, Storybook & tests  |
| [docs/shared-api.md](docs/shared-api.md)               | Canonical reference for shared inputs, outputs, lifecycle events & types     |
| [docs/design-tokens.md](docs/design-tokens.md)         | Global `--iv-*` tokens, dark mode, and per-component token overrides         |
| [docs/primitives/README.md](docs/primitives/README.md) | Catalog of `<iv-*>` design-system primitives with examples & API docs        |
| [docs/components/README.md](docs/components/README.md) | Catalog of `<iv-*>` molecules & organisms with examples & API docs           |
| [.agents/GEMINI.md](.agents/GEMINI.md)                 | AI agent rules, module boundaries, and component discovery pointers          |
