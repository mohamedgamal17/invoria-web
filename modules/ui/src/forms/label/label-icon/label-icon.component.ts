import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable icon slot (`iv-label-icon`) inside `<iv-label>`.
 */
@Component({
  selector: 'iv-label-icon',
  standalone: true,
  templateUrl: './label-icon.component.html',
  styleUrl: './label-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-label__icon',
    'aria-hidden': 'true',
  },
})
export class IvLabelIconComponent extends IvBaseComponent {}
