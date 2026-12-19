import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable icon slot (`iv-list-item-icon`) inside `<iv-list-item>`.
 */
@Component({
  selector: 'iv-list-item-icon',
  standalone: true,
  templateUrl: './list-item-icon.component.html',
  styleUrl: './list-item-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-list-item__icon',
  },
})
export class IvListItemIconComponent extends IvBaseComponent {}
