import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable alert action container (`iv-alert-actions`) inside `<iv-alert>`.
 */
@Component({
  selector: 'iv-alert-actions',
  standalone: true,
  templateUrl: './alert-actions.component.html',
  styleUrl: './alert-actions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvAlertActionsComponent extends IvBaseComponent {}
