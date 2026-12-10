import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../common';

/**
 * Declarative timeline item (`iv-timeline-item`) for composing static or custom timelines.
 */
@Component({
  selector: 'iv-timeline-item',
  standalone: true,
  templateUrl: './timeline-item.component.html',
  styleUrl: './timeline-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTimelineItemComponent extends IvBaseComponent {
  last = input<boolean>(false);
  hasCustomMarker = input<boolean>(false);

  protected readonly itemClasses = computed(() => {
    const classes = ['iv-timeline-item'];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
