import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable badge slot (`iv-navigation-item-badge`) inside `<iv-navigation-item>`.
 */
@Component({
  selector: 'iv-navigation-item-badge',
  standalone: true,
  templateUrl: './navigation-item-badge.component.html',
  styleUrl: './navigation-item-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-navigation-item__badge',
  },
})
export class IvNavigationItemBadgeComponent extends IvBaseComponent {}
