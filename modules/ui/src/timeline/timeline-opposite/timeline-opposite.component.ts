import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable opposite-side slot (`iv-timeline-opposite`) inside `<iv-timeline-item>`.
 */
@Component({
  selector: 'iv-timeline-opposite',
  standalone: true,
  templateUrl: './timeline-opposite.component.html',
  styleUrl: './timeline-opposite.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-timeline-item__opposite-slot',
  },
})
export class IvTimelineOppositeComponent extends IvBaseComponent {}
