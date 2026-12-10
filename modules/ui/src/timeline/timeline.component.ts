import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  input,
  TemplateRef,
} from '@angular/core';
import { IvBaseComponent } from '../common';
import type {
  IvTimelineAlign,
  IvTimelineLayout,
  IvTimelineTemplateContext,
} from './timeline.types';

/**
 * Chronological timeline molecule (`iv-timeline`).
 * Supports data-driven `items` with `#marker`, `#content`, and `#opposite` templates,
 * or declarative `<iv-timeline-item>` children.
 */
@Component({
  selector: 'iv-timeline',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTimelineComponent<TItem = unknown> extends IvBaseComponent {
  items = input<readonly TItem[]>([]);
  align = input<IvTimelineAlign>('left');
  layout = input<IvTimelineLayout>('vertical');

  markerTemplate = input<TemplateRef<IvTimelineTemplateContext<TItem>> | null>(null);
  contentTemplate = input<TemplateRef<IvTimelineTemplateContext<TItem>> | null>(null);
  oppositeTemplate = input<TemplateRef<IvTimelineTemplateContext<TItem>> | null>(null);

  private readonly projectedMarkerTemplate = contentChild<
    TemplateRef<IvTimelineTemplateContext<TItem>>
  >('marker');
  private readonly projectedContentTemplate = contentChild<
    TemplateRef<IvTimelineTemplateContext<TItem>>
  >('content');
  private readonly projectedOppositeTemplate = contentChild<
    TemplateRef<IvTimelineTemplateContext<TItem>>
  >('opposite');

  protected readonly effectiveMarkerTemplate = computed(
    () => this.markerTemplate() ?? this.projectedMarkerTemplate() ?? null,
  );

  protected readonly effectiveContentTemplate = computed(
    () => this.contentTemplate() ?? this.projectedContentTemplate() ?? null,
  );

  protected readonly effectiveOppositeTemplate = computed(
    () => this.oppositeTemplate() ?? this.projectedOppositeTemplate() ?? null,
  );

  protected readonly timelineClasses = computed(() => {
    const classes = [
      'iv-timeline',
      `iv-timeline--${this.layout()}`,
      `iv-timeline--align-${this.align()}`,
    ];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
