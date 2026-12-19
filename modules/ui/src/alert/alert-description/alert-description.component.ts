import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable alert description (`iv-alert-description`) inside `<iv-alert>`.
 */
@Component({
  selector: 'iv-alert-description',
  standalone: true,
  templateUrl: './alert-description.component.html',
  styleUrl: './alert-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvAlertDescriptionComponent extends IvBaseComponent {}
