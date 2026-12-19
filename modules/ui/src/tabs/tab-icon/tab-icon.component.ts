import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable icon slot (`iv-tab-icon`) inside `<iv-tab>`.
 */
@Component({
  selector: 'iv-tab-icon',
  standalone: true,
  templateUrl: './tab-icon.component.html',
  styleUrl: './tab-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-tab__icon',
  },
})
export class IvTabIconComponent extends IvBaseComponent {}
