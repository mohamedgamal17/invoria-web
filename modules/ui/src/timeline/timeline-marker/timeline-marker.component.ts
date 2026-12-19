import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable custom marker slot (`iv-timeline-marker`) inside `<iv-timeline-item>`.
 */
@Component({
  selector: 'iv-timeline-marker',
  standalone: true,
  templateUrl: './timeline-marker.component.html',
  styleUrl: './timeline-marker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-timeline-item__marker-slot',
  },
})
export class IvTimelineMarkerComponent extends IvBaseComponent {}
