# Toast (`<iv-toast>` & `IvToastService`)

- **Class:** `IvToastComponent`, `IvToastService`
- **Selector:** `iv-toast`
- **Import:** `import { IvToastComponent, IvToastService } from '@invoria/ui';`
- **Source:** [`toast.component.ts`](../../src/toast/toast.component.ts)

Signal-backed global notification queue and portal host supporting severity helpers, channel keys, auto-dismiss timers, and pause-on-hover.

---

## Examples

```typescript
const toast = inject(IvToastService);
toast.success('Order #ORD-1042 confirmed.');
toast.error('Unable to connect to server.', 'Error', { sticky: true });
```

```html
<iv-toast position="top-right" [maxVisible]="5" />
```

---

## Component API (`IvToastComponent`)

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent).

| Name         | Type                                                                                                 | Default       | Description                                       |
| ------------ | ---------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------------- |
| `position`   | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'top-center' \| 'bottom-center'`    | `'top-right'` | Viewport corner/edge anchor.                      |
| `key`        | `string \| null`                                                                                     | `null`        | Optional channel filter matching `options.key`.   |
| `maxVisible` | `number`                                                                                             | `5`           | Maximum simultaneous visible toast items.         |

## Service API (`IvToastService`)

- `items`: `Signal<readonly IvToastItem[]>`
- `show(options: IvToastOptions): string`
- `success(detail, summary?, extra?)`, `info(...)`, `warning(...)`, `error(...)`
- `dismiss(toastId: string): void`
- `clear(key?: string): void`

### Exported Types

`IvToastSeverity`, `IvToastPosition`, `IvToastOptions`, `IvToastItem`.
