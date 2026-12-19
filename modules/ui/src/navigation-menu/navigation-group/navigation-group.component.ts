import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable group container (`iv-navigation-group`) inside `<iv-navigation-menu>`.
 */
@Component({
  selector: 'iv-navigation-group',
  standalone: true,
  templateUrl: './navigation-group.component.html',
  styleUrl: './navigation-group.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-navigation-menu__group',
    role: 'group',
  },
})
export class IvNavigationGroupComponent extends IvBaseComponent {}
