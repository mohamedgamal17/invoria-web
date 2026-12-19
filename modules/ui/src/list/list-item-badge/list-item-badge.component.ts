import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable badge slot (`iv-list-item-badge`) inside `<iv-list-item>`.
 */
@Component({
  selector: 'iv-list-item-badge',
  standalone: true,
  templateUrl: './list-item-badge.component.html',
  styleUrl: './list-item-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-list-item__badge',
  },
})
export class IvListItemBadgeComponent extends IvBaseComponent {}
