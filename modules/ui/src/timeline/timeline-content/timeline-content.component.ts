import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable body content slot (`iv-timeline-content`) inside `<iv-timeline-item>`.
 */
@Component({
  selector: 'iv-timeline-content',
  standalone: true,
  templateUrl: './timeline-content.component.html',
  styleUrl: './timeline-content.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-timeline-item__content-slot',
  },
})
export class IvTimelineContentComponent extends IvBaseComponent {}
