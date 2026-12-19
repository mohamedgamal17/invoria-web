import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  input,
} from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_TIMELINE_CONTEXT, type IvTimelineContext } from '../timeline-context';
import { IvTimelineItemComponent } from '../timeline-item';
import type { IvTimelineAlign, IvTimelineLayout } from '../timeline.types';

/**
 * Composable chronological timeline molecule (`iv-timeline`).
 * Project `<iv-timeline-item>` children composed with `<iv-timeline-opposite>`,
 * `<iv-timeline-marker>`, and `<iv-timeline-content>`.
 */
@Component({
  selector: 'iv-timeline',
  standalone: true,
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: IV_TIMELINE_CONTEXT,
      useFactory: (component: IvTimelineComponent): IvTimelineContext => component.context,
      deps: [IvTimelineComponent],
    },
  ],
})
export class IvTimelineComponent extends IvBaseComponent {
  align = input<IvTimelineAlign>('left');
  layout = input<IvTimelineLayout>('vertical');

  private readonly itemChildren = contentChildren(IvTimelineItemComponent);

  readonly context: IvTimelineContext = {
    isLastItem: (item: unknown) => {
      const items = this.itemChildren();
      return items.length > 0 && items[items.length - 1] === item;
    },
  };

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
