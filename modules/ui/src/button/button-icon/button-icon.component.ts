import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable icon slot (`iv-button-icon`) inside `<iv-button>`.
 */
@Component({
  selector: 'iv-button-icon',
  standalone: true,
  templateUrl: './button-icon.component.html',
  styleUrl: './button-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-btn__icon',
    'aria-hidden': 'true',
  },
})
export class IvButtonIconComponent extends IvBaseComponent {}
