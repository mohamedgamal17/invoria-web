import { ChangeDetectionStrategy, Component, computed, contentChild, inject } from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_TIMELINE_CONTEXT } from '../timeline-context';
import { IvTimelineMarkerComponent } from '../timeline-marker';

/**
 * Composable item (`iv-timeline-item`) inside `<iv-timeline>`.
 */
@Component({
  selector: 'iv-timeline-item',
  standalone: true,
  templateUrl: './timeline-item.component.html',
  styleUrl: './timeline-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTimelineItemComponent extends IvBaseComponent {
  private readonly timelineContext = inject(IV_TIMELINE_CONTEXT, { optional: true });
  private readonly markerSlot = contentChild(IvTimelineMarkerComponent);

  protected readonly hasCustomMarker = computed(() => Boolean(this.markerSlot()));
  protected readonly isLast = computed(() => this.timelineContext?.isLastItem(this) ?? false);

  protected readonly itemClasses = computed(() => {
    const classes = ['iv-timeline-item'];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
