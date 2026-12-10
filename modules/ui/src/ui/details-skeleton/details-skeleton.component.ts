import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvCardComponent } from '../../card';

/**
 * 3-tile details skeleton loader shared across details pages.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release.
 */
@Component({
  selector: 'app-details-skeleton',
  standalone: true,
  imports: [IvCardComponent],
  styleUrl: '../_shared/composite-patterns.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './details-skeleton.component.html',
})
export class DetailsSkeletonComponent {}
