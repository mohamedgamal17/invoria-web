# Error Card (`<app-error-card>`)

- **Class:** `ErrorCardComponent`
- **Selector:** `app-error-card`
- **Import:** `import { ErrorCardComponent } from '@invoria/ui';`
- **Source:** [`error-card.component.ts`](../../src/ui/error-card/error-card.component.ts)

A standard inline error card with a retry button shared across details and container pages when an API load fails.

---

## Examples

```html
@if (loadError(); as errorMessage) {
<app-error-card
  title="Failed to load order"
  [message]="errorMessage"
  retryLabel="Try Again"
  (retry)="reloadOrder()"
/>
}
```

---

## Component API

> Standalone `<iv-card>` + `<iv-button>` composite component (deprecated; does not inherit from `IvBase*` directives).

### Inputs

| Name         | Type                    | Default   | Description                        |
| ------------ | ----------------------- | --------- | ---------------------------------- |
| `title`      | `string` **(required)** | —         | Error heading text.                |
| `message`    | `string` **(required)** | —         | Human-readable error details.      |
| `retryLabel` | `string`                | `'Retry'` | Label for the retry action button. |

### Outputs

| Name    | Payload | Description                                  |
| ------- | ------- | -------------------------------------------- |
| `retry` | `void`  | Emits when the user clicks the retry button. |
