import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Custom icon slot (`iv-alert-icon`) inside `<iv-alert>`.
 */
@Component({
  selector: 'iv-alert-icon',
  standalone: true,
  templateUrl: './alert-icon.component.html',
  styleUrl: './alert-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvAlertIconComponent extends IvBaseComponent {}
