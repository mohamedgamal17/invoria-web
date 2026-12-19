import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Description element (`iv-empty-description`) inside `<iv-empty-state>`.
 */
@Component({
  selector: 'iv-empty-description',
  standalone: true,
  templateUrl: './empty-description.component.html',
  styleUrl: './empty-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvEmptyDescriptionComponent extends IvBaseComponent {}
