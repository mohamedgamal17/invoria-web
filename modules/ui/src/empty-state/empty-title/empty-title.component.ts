import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Title element (`iv-empty-title`) inside `<iv-empty-state>`.
 */
@Component({
  selector: 'iv-empty-title',
  standalone: true,
  templateUrl: './empty-title.component.html',
  styleUrl: './empty-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvEmptyTitleComponent extends IvBaseComponent {}
