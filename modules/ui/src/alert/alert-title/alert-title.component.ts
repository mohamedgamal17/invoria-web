import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable alert title (`iv-alert-title`) inside `<iv-alert>`.
 */
@Component({
  selector: 'iv-alert-title',
  standalone: true,
  templateUrl: './alert-title.component.html',
  styleUrl: './alert-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-alert__title',
  },
})
export class IvAlertTitleComponent extends IvBaseComponent {}
