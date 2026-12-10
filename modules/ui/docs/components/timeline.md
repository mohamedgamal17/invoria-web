# Timeline (`<iv-timeline>`)

- **Classes:** `IvTimelineComponent`, `IvTimelineItemComponent`
- **Selectors:** `iv-timeline`, `iv-timeline-item`
- **Import:** `import { IvTimelineComponent, IvTimelineItemComponent } from '@invoria/ui';`
- **Source:** [`timeline.component.ts`](../../src/timeline/timeline.component.ts)

Chronological event track supporting data-driven `items` (with `#marker`, `#content`, `#opposite` templates) or declarative `<iv-timeline-item>` children.

---

## Examples

```html
<iv-timeline [items]="events()" align="left">
  <ng-template #marker let-event>
    <iv-tag [value]="event.status" size="xs" />
  </ng-template>
  <ng-template #content let-event>
    <p>{{ event.detail }}</p>
  </ng-template>
</iv-timeline>
```

---

## Shared API Reference

Extends [`IvBaseComponent`](../shared-api.md#1-ivbasecomponent).

---

## Component API

| Name     | Type                           | Default      | Description                                   |
| -------- | ------------------------------ | ------------ | --------------------------------------------- |
| `items`  | `readonly TItem[]`             | `[]`         | Data-driven event items.                      |
| `align`  | `'left' \| 'right' \| 'alternate'` | `'left'` | Content alignment relative to markers.        |
| `layout` | `'vertical' \| 'horizontal'`   | `'vertical'` | Timeline orientation.                         |

### Exported Types

`IvTimelineAlign`, `IvTimelineLayout`, `IvTimelineTemplateContext`.
