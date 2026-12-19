import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Action buttons container (`iv-empty-actions`) inside `<iv-empty-state>`.
 */
@Component({
  selector: 'iv-empty-actions',
  standalone: true,
  templateUrl: './empty-actions.component.html',
  styleUrl: './empty-actions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvEmptyActionsComponent extends IvBaseComponent {}
